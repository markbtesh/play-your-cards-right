import test from "node:test";
import assert from "node:assert/strict";
import {
  getArticles,
  getProfiles,
  getProfile,
  getArticle,
  getGuides,
  getBlogPosts,
  getNewsPosts,
  filterProfiles,
  topics,
} from "../src/lib/content.ts";

test("Blog, Guides and News have distinct routes and collections", async () => {
  const { articlePath, getConnections } = await import("../src/lib/connections.ts");
  assert.equal(getBlogPosts().length, 29);
  assert.equal(getGuides().length, 13);
  assert.equal(getNewsPosts().length, 2);
  assert.equal(getGuides().length + getBlogPosts().length + getNewsPosts().length, getArticles().length);
  for (const topic of topics) {
    assert.ok(getGuides().some((guide) => guide.topic === topic.slug && guide.sections.length >= 5), topic.slug + " has a substantive guide");
    assert.ok(getBlogPosts().some((post) => post.topic === topic.slug && !post.news && post.publishedAt), topic.slug + " has a focused post");
  }
  for (const post of getBlogPosts()) {
    assert.equal(articlePath(post.slug), `/journal/${post.slug}/`);
    assert.ok(!getGuides().some((guide) => guide.slug === post.slug));
    assert.ok(getConnections().searchItems.some((item) => item.href === articlePath(post.slug) && item.kind === "Blog post"));
  }
  for (const guide of getGuides()) assert.equal(articlePath(guide.slug), `/learn/${guide.slug}/`);
  for (const news of getNewsPosts()) {
    assert.equal(articlePath(news.slug), `/news/${news.slug}/`);
    assert.ok(!getGuides().some((guide) => guide.slug === news.slug));
    assert.ok(!getBlogPosts().some((post) => post.slug === news.slug));
    assert.ok(getConnections().searchItems.some((item) => item.href === articlePath(news.slug) && item.kind === "News"));
  }
});

test("published content has unique route-safe slugs and resolves references", () => {
  for (const collection of [getArticles(), getProfiles()]) {
    const slugs = collection.map((item) => item.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const slug of slugs) assert.match(slug, /^[a-z]+(?:-[a-z0-9]+)*$/);
  }
  for (const article of getArticles()) {
    assert.ok(getProfile(article.relatedProfile));
    assert.ok(article.sections.length > 0);
    assert.equal(getArticle(article.slug), article);
  }
  assert.equal(getArticle("missing"), undefined);
  assert.equal(getProfile("../../private"), undefined);
});
test("Blog reading paths lead to a relevant post and a practical Guide", async () => {
  const { blogReadingPaths } = await import("../src/lib/connections.ts");
  assert.deepEqual(new Set(Object.keys(blogReadingPaths)), new Set(getBlogPosts().map((post) => post.slug)));
  for (const post of getBlogPosts()) {
    const path = blogReadingPaths[post.slug];
    assert.ok(getGuides().some((guide) => guide.slug === path.guide), post.slug + " has a Guide");
    if (path.next) {
      const next = getBlogPosts().find((item) => item.slug === path.next);
      assert.ok(next, post.slug + " has a published next post");
      assert.equal(next.topic, post.topic);
      assert.notEqual(next.slug, post.slug);
    }
  }
});
test("new Blog coverage includes sourced answers in all six topics", () => {
  const batch = getBlogPosts().filter((post) => post.publishedAt === "2026-12-11");
  assert.equal(batch.length, 12);
  for (const topic of topics) assert.equal(batch.filter((post) => post.topic === topic.slug).length, 2, topic.slug);
  for (const post of batch) {
    assert.ok(post.sources && post.sources.length >= 2, post.slug + " has source notes");
    assert.ok(post.sections.length >= 3, post.slug + " has a complete answer");
    assert.ok(post.sections.every((section) => section.body.length > 150), post.slug + " has substantive sections");
  }
});
test("search handles case, whitespace, all content, and no matches", () => {
  assert.equal(
    filterProfiles(getProfiles(), "  CASH BACK ")[0]?.slug,
    "cash-back",
  );
  assert.equal(filterProfiles(getProfiles(), "").length, getProfiles().length);
  assert.equal(filterProfiles(getProfiles(), "not-a-card").length, 0);
});

test("subject metadata resolves article links and primary subjects", async () => {
  const { articlePath, getConnections, primarySubtopic } =
    await import("../src/lib/connections.ts");
  const { navigation, searchItems } = getConnections();
  assert.equal(navigation.length, 6);
  const debt = navigation.find((t) => t.slug === "debt-repayment")!;
  assert.ok(debt);
  assert.equal(debt.groups.length, 5);
  assert.equal(debt.articles.length, 9);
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
  assert.ok(searchItems.some((item) => item.href === articlePath("credit-card-repayment-plan")));
  const payments = navigation.find((t) => t.slug === "payments-costs")!;
  assert.ok(
    !payments.groups.some((g) =>
      ["paying-down-balances", "payment-difficulties"].includes(g.slug),
    ),
  );
});

test('homepage Guide and Blog sections use separate collections', async () => {
  const { getHomeContent } = await import('../src/lib/home.ts');
  const { existsSync } = await import('node:fs');
  const home = getHomeContent();
  const visiblePosts = [...home.stories, ...home.justAdded, ...home.fieldNotes, home.grace];
  assert.deepEqual(visiblePosts, home.primarySlots);
  assert.equal(home.stories.length, 5, 'story cards run two across, then three');
  assert.equal(new Set(visiblePosts.map(a => a.slug)).size, visiblePosts.length, 'no Blog post repeats in the editorial section');
  assert.equal(home.hand.length, 4);
  assert.ok(home.hand.every(c => c.author && c.date), 'every hand card leads with its date and author');
  assert.equal(home.hand[0].slug, getNewsPosts()[0].slug, 'newest News post leads the hand');
  const rest = home.hand.slice(1).map(c => c.date);
  assert.deepEqual(rest, [...rest].sort().reverse(), 'the rest of the hand is newest first');
  assert.ok(getNewsPosts().slice(0, 4).every(n => home.hand.some(c => c.slug === n.slug)), 'hand leads with News');
  assert.ok(home.hand.every(c => !home.primarySlots.some(p => p.slug === c.slug)), 'hand repeats no Blog section post');
  for (const card of home.hand) assert.ok(card.image && existsSync(new URL('../public' + card.image, import.meta.url)), card.slug);
  assert.ok(home.primarySlots.every(a => getBlogPosts().some(post => post.slug === a.slug) && a.href.startsWith('/journal/') && a.byline));
  assert.equal(home.guideCards.length, 6);
  assert.deepEqual(new Set(home.guideCards.map(a => a.topic)), new Set(getGuides().map(a => a.topic)), 'one guide per topic');
  assert.ok(home.guideCards.every(a => getGuides().some(guide => guide.slug === a.slug) && a.href.startsWith('/learn/')));
  for (const slot of [...home.primarySlots, ...home.guideCards]) {
    assert.ok(getArticle(slot.slug));
    if (slot.image) assert.ok(existsSync(new URL('../public' + slot.image, import.meta.url)), slot.image);
  }
  assert.ok(existsSync(new URL('../public' + home.deskImage, import.meta.url)));
  assert.equal(home.topics.reduce((sum, t) => sum + t.count, 0), getBlogPosts().length);
  assert.equal(home.topics.length, 6);
});
test('homepage calculators match defaults and boundary cases', async () => {
  const { utilization, payoff, feeValue } = await import('../src/lib/calculators.ts');
  assert.equal(utilization(1200, 5000).toFixed(1), '24.0');
  const result = payoff(3000, 24, 150);
  assert.equal(result.months, 26);
  assert.equal(Math.round(result.interest!), 870);
  assert.equal(Math.round(result.total!), 3870);
  assert.deepEqual(feeValue(1800, 1.5, 95), { earned: 324, fee: 95, net: 229 });
  for (const payment of [25, 59, 60]) assert.equal(payoff(3000, 24, payment).months, null);
  const more = payoff(3000, 24, 200);
  assert.deepEqual([result.months - more.months!, Math.round(result.interest! - more.interest!)], [7, 267], '$50 more a month');
  assert.equal(payoff(3000, 0, 150).months, 20);
  assert.equal(utilization(0, 500), 0);
  assert.equal(utilization(15000, 500), 3000);
  assert.equal(feeValue(100, .5, 700).net, -694);
  assert.equal(payoff(15000, 5, 65).months, 600);
});
test('comment previews normalize text and reject invalid fields', async () => {
  const { validateCommentPreview } = await import('../src/lib/comment-preview.ts');
  const valid = validateCommentPreview({ name: '  Sam   Lee  ', body: '  A useful question\r\nabout the statement.  ' });
  assert.deepEqual(valid.errors, {});
  assert.equal(valid.value.name, 'Sam Lee');
  assert.equal(valid.value.body, 'A useful question\nabout the statement.');
  const invalid = validateCommentPreview({ name: 'S', body: 'too short' });
  assert.deepEqual(Object.keys(invalid.errors).sort(), ['body', 'name']);
  assert.ok(validateCommentPreview({ name: 'Sam', body: 'A question with a control\u0000character.' }).errors.body);
});
