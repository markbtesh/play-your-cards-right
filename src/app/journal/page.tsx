import { getBlogPosts, topics } from "@/lib/content";
import { articlePath } from "@/lib/connections";
import "./journal-v3.css";
import { pageMetadata } from "@/lib/site";
import { JournalSearch } from "./journal-search";
import {
  StoryCard,
  EditorialNewsletter,
} from "@/components/editorial";
export const metadata = pageMetadata(
  "The Blog: credit cards, costs and credit health",
  "Practical reading on card costs, account security, credit reports and rewards. Find explainers, comparisons and checklists.",
  "/journal/",
);
export default function Journal() {
  const all = getBlogPosts().slice().sort((a, b) => (b.publishedAt || "").localeCompare(a.publishedAt || ""));
  const pick = (s: string) => all.find((a) => a.slug === s)!;
  // Each post appears once above the archive: front, questions, reading path and starters don't overlap.
  const starters = [
    "keep-or-close-a-card",
    "why-credit-scores-differ",
    "which-card-to-pay-first",
    "credit-freeze-or-fraud-alert",
  ];
  return (
    <main id="main" className="ed-publication ed-journal journal-v3">
      <header className="ed-page-head">
        <div className="journal-v3-intro">
          <h1>The Blog<span>.</span></h1>
          <p className="journal-v3-deck">Short answers to everyday card questions.</p>
          <JournalSearch posts={all.map((post) => ({ title: post.title, description: post.description, href: articlePath(post.slug), topic: topics.find((topic) => topic.slug === post.topic)?.title || "Blog" }))} />
        </div>
        <div className="journal-v3-head-aside"><span className="ed-kicker">Card rule changes</span><a href="/news/">News <span aria-hidden="true">↗</span></a></div>
      </header>
      <nav className="ed-journal-topics" aria-label="Blog topics"><span>Explore a topic</span>{topics.filter(topic => all.some(post => post.topic === topic.slug)).map(topic => <a href={`/topics/${topic.slug}/`} key={topic.slug}>{topic.title} <span aria-hidden="true">↗</span></a>)}</nav>
      <div className="journal-v3-section-label"><span className="ed-kicker">Featured story</span></div>
      <section className="ed-journal-front" aria-label="Featured reading">
        <article className="ed-front-lead">
          <StoryCard
            article={pick("statement-balance-vs-current-balance")}
            image
            feature
          />
        </article>
        <div className="ed-front-support">
          <span className="ed-kicker">More</span>
          <article><StoryCard article={pick("bank-text-verification")} image /></article>
          <article><StoryCard article={pick("rewards-after-costs")} /></article>
        </div>
      </section>
      <section className="journal-v3-start" aria-labelledby="journal-start-title">
        <div className="journal-v3-section-heading"><div><span className="ed-kicker">Your first reads</span><h2 id="journal-start-title">Start here<span>.</span></h2></div><a href="/learn/">Explore all Guides <span aria-hidden="true">↗</span></a></div>
        <div className="journal-v3-starter-grid">{starters.map((slug, index) => <a href={articlePath(slug)} key={slug}><span className="journal-v3-starter-number">{String(index + 1).padStart(2, "0")}</span><span className="journal-v3-starter-topic">{topics.find((topic) => topic.slug === pick(slug).topic)?.title}</span><h3>{pick(slug).title}</h3><span className="journal-v3-starter-arrow" aria-hidden="true">↗</span></a>)}</div>
      </section>
      <section className="journal-v3-discover" aria-label="Find your next read">
        <aside className="ed-front-brief">
          <span className="ed-kicker">Start with a question</span>
          <h2>What’s on your mind?</h2>
          <nav aria-label="Reading by situation">
            {[
              [
                "Why is my balance still on my report?",
                "utilization-after-paying",
              ],
              ["How do I check a charge I don't recognize?", "unfamiliar-charge-checklist"],
              ["How does a refund affect my bill?", "refund-after-statement"],
              [
                "What should we agree before sharing a card?",
                "authorized-user-agreement",
              ],
            ].map(([label, slug]) => (
              <a href={articlePath(slug)} key={slug}>
                {label}
              </a>
            ))}
          </nav>
          <a className="ed-brief-footer" href="#all-posts">Browse all posts <span aria-hidden="true">↗</span></a>
        </aside>
        <section className="ed-reading-path">
        <div>
          <span className="ed-kicker">Read together</span>
          <h2>Follow a balance through the billing cycle.</h2>
        </div>
        <ol>
          {[
            "purchase-grace-period",
            "interest-after-grace-period",
          ].map((s) => (
            <li key={s}>
              <a href={articlePath(s)}>{pick(s).title}</a>
            </li>
          ))}
        </ol>
        </section>
      </section>
      <section className="ed-journal-all" id="all-posts" aria-labelledby="all-posts-title">
        <div className="ed-section-heading"><div><span className="ed-kicker">The archive</span><h2 id="all-posts-title">Latest articles<span>.</span></h2></div><span>{all.length} posts / 6 topics</span></div>
        <div className="ed-journal-all-grid">{all.map((post, index) => {
          const topic = topics.find((item) => item.slug === post.topic);
          const image = post.image || post.coverImage;
          return <article key={post.slug} data-topic={post.topic}>
            <a className="journal-v3-archive-card" href={articlePath(post.slug)}>
              {image ? <img src={image} alt="" width="900" height="600" loading="eager" /> : <div className="journal-v3-type-art" aria-hidden="true"><span>Play Your Cards Right</span><strong>{String(index + 1).padStart(2, "0")}</strong><small>{topic?.title}</small></div>}
              <div className="journal-v3-archive-copy"><span className="ed-kicker">{topic?.title}</span><h3>{post.title}</h3><p>{post.description}</p><div className="journal-v3-archive-meta"><span>{post.publishedAt ? new Date(`${post.publishedAt}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" }) : `By ${post.byline?.author.name}`}</span><span>{post.minutes} min read</span></div></div>
            </a>
          </article>;
        })}</div>
      </section>
      <EditorialNewsletter />
    </main>
  );
}
