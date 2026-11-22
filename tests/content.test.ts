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

test("six-topic navigation connects every subject to real guides and primary subjects", async () => {
  const { getConnections, primarySubtopic } =
    await import("../src/lib/connections.ts");
  const { navigation, searchItems } = getConnections();
  assert.equal(navigation.length, 6);
  const debt = navigation.find((t) => t.slug === "debt-repayment")!;
  assert.ok(debt);
  assert.equal(debt.groups.length, 5);
  assert.equal(debt.articles.length, 5);
  for (const topic of navigation) {
    assert.ok(topic.tool.href);
    for (const group of topic.groups) {
      assert.ok(group.articles.length > 0);
      assert.equal(group.questions.length, 3);
      for (const article of group.articles) assert.ok(getArticle(article.slug));
    }
    for (const article of topic.articles)
      assert.ok(
        topic.groups.some((g) => g.slug === primarySubtopic[article.slug]),
        article.slug + " primary subject",
      );
  }
  assert.ok(searchItems.some((item) => item.href === debt.href));
  for (const group of debt.groups)
    assert.ok(searchItems.some((item) => item.href === group.href));
  const payments = navigation.find((t) => t.slug === "payments-costs")!;
  assert.ok(
    !payments.groups.some((g) =>
      ["paying-down-balances", "payment-difficulties"].includes(g.slug),
    ),
  );
});
