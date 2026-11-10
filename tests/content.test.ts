import test from "node:test";
import assert from "node:assert/strict";
import {
  getArticles,
  getProfiles,
  getProfile,
  getArticle,
  filterProfiles,
} from "../src/lib/content.ts";

test("published content has unique route-safe slugs and resolves references", () => {
  for (const collection of [getArticles(), getProfiles()]) {
    const slugs = collection.map((item) => item.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.match(slug, /^[a-z]+(?:-[a-z]+)*$/);
  }
  for (const article of getArticles()) {
    assert.ok(getProfile(article.relatedProfile));
    assert.ok(article.sections.length > 0);
    assert.equal(getArticle(article.slug), article);
  }
  assert.equal(getArticle("missing"), undefined);
  assert.equal(getProfile("../../private"), undefined);
});
test("search handles case, whitespace, all content, and no matches", () => {
  assert.equal(
    filterProfiles(getProfiles(), "  CASH BACK ")[0]?.slug,
    "cash-back",
  );
  assert.equal(filterProfiles(getProfiles(), "").length, getProfiles().length);
  assert.equal(filterProfiles(getProfiles(), "not-a-card").length, 0);
});
