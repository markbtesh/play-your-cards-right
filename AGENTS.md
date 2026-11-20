# Play Your Cards Right

Use Ponytail discipline: understand callers before editing; reuse existing code; add only what the task needs. Preserve accessibility, validation, and error handling. Test nontrivial behavior.

- Next.js App Router with static export. Keep editorial pages as Server Components.
- Only the card fan, explorer, comparison controls, and mobile navigation need client state.
- Read content through src/lib/content.ts. Do not fetch local content over HTTP.
- No real issuer offers, ratings, or affiliate links without verified source data.
- One animation library: Motion. Pointer motion uses motion values, not React state.
- No global CMS integration scaffolding; replace the content functions when needed.
- Run npm run verify and relevant browser checks before delivery.
- Do not enable indexing on a preview or invent a public canonical domain.

- Never publish real credit card product names anywhere on the site, blog, metadata, structured data, artwork, URLs, or outbound product links. Use generic card categories and educational examples.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
