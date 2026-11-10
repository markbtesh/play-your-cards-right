import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { resolve, join } from "node:path";
import { gzipSync } from "node:zlib";

const root = resolve("out");
async function filesAt(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await filesAt(path)));
    else files.push(path);
  }
  return files;
}
const files = await filesAt(root);
const pages = files.filter(
  (path) =>
    path.endsWith("/index.html") &&
    !path.includes("/_not-found/") &&
    !path.includes("/404/"),
);
const titles = new Set();
const descriptions = new Set();
for (const path of pages) {
  const html = await readFile(path, "utf8");
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(
    /<meta name="description" content="([^"]*)"/,
  )?.[1];
  assert.ok(title && description, `Missing metadata: ${path}`);
  assert.ok(!titles.has(title), `Duplicate title: ${path}`);
  assert.ok(!descriptions.has(description), `Duplicate description: ${path}`);
  titles.add(title);
  descriptions.add(description);
  assert.equal(
    (html.match(/<h1(?:\s|>)/g) || []).length,
    1,
    `Expected one h1: ${path}`,
  );
  assert.match(
    html,
    /<link rel="canonical" href="https:\/\/play-your-cards-right\./,
  );
  assert.match(html, /<meta name="robots" content="noindex, nofollow"/);
  for (const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)[^" ]*"/g)) {
    const target = match[1];
    if (target.startsWith("//")) continue;
    const file = join(root, target, target.endsWith("/") ? "index.html" : "");
    assert.ok(
      (await stat(file).catch(() => null))?.isFile(),
      `${path}: missing ${target}`,
    );
  }
  for (const match of html.matchAll(
    /<script type="application\/ld\+json">(.*?)<\/script>/g,
  ))
    JSON.parse(match[1]);
}
const home = await readFile(join(root, "index.html"), "utf8");
const scripts = [
  ...new Set(
    [...home.matchAll(/<script[^>]*src="([^"]+)"[^>]*>/g)]
      .filter((match) => !/noModule/i.test(match[0]))
      .map((match) => match[1]),
  ),
];
let scriptBytes = 0;
let gzipBytes = 0;
for (const src of scripts) {
  const data = await readFile(join(root, src));
  scriptBytes += data.byteLength;
  gzipBytes += gzipSync(data).byteLength;
}
assert.ok(gzipBytes < 200_000, `Initial script budget exceeded: ${gzipBytes}`);
assert.ok(
  home.includes("Your") && home.includes("move"),
  "Hero headline missing from server HTML",
);
console.log(
  JSON.stringify(
    {
      pagesChecked: pages.length,
      initialScriptFiles: scripts.length,
      scriptBytes,
      modernInitialGzipBytes: gzipBytes,
      scriptBudget: 200000,
      checks: [
        "metadata uniqueness",
        "single H1",
        "canonicals",
        "noindex preview",
        "local links/assets",
        "structured data JSON",
        "headline in HTML",
      ],
    },
    null,
    2,
  ),
);
