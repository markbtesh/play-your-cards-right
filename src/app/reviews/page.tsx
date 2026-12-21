import { EditorialNewsletter } from "@/components/editorial";
import { getArticle } from "@/lib/content";
import { articlePath } from "@/lib/connections";
import { pageMetadata } from "@/lib/site";
import "../topics/[slug]/topic.css";
import "./reviews.css";

export const metadata = pageMetadata(
  "Evaluating credit cards",
  "Learn how to evaluate credit card fees, rewards, and terms.",
  "/reviews/",
);

const checks = [
  { slug: "find-your-card-fit", title: "Name the job", body: "Decide what the card should do: build credit, earn on everyday spending, cover travel, or cost less while you carry a balance." },
  { slug: "credit-card-rates-fees-box", title: "Price the costs", body: "Write down the annual fee, the purchase APR and any fee your habits would trigger before you look at a single reward." },
  { slug: "rewards-value-plan", title: "Value only what you’ll use", body: "Estimate a year of rewards from your real spending, at the redemption you would actually take, then subtract the fee." },
  { slug: "credit-card-terms", title: "Read the agreement", body: "Check how the grace period, penalty APR and promotional rates work in the cardholder agreement, not the marketing page." },
];

// Same parts as a topic page: navy hero with a first-read aside, numbered cards, the cream Guide band.
export default function ReviewGuides() {
  const workbook = getArticle("card-comparison-workbook")!;
  return (
    <main id="main" className="topic-v3 evaluate">
      <nav className="topic-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>Evaluate options</span></nav>
      <header className="topic-v3-hero">
        <div>
          <span className="topic-v3-eyebrow">Before you apply</span>
          <h1>Evaluate your options<span>.</span></h1>
          <p>Four checks, in order, so rewards are never the first thing you weigh.</p>
        </div>
        <aside><span>Run the numbers</span><p>Put two card categories side by side.</p><a href="/compare/">Compare card types <span aria-hidden="true">↗</span></a></aside>
      </header>

      <section className="topic-v3-subjects" id="evaluate-checks" aria-labelledby="evaluate-checks-heading">
        <div className="topic-v3-section-head"><h2 id="evaluate-checks-heading">Run these on any card</h2></div>
        <div className="topic-v3-grid">{checks.map((check, index) => <a href={articlePath(check.slug)} key={check.slug} className="topic-v3-card">
          <span className="topic-v3-number">{String(index + 1).padStart(2, "0")}</span>
          <h3>{check.title}</h3>
          <p>{check.body}</p>
          <small>{getArticle(check.slug)?.title}</small>
          <span className="topic-v3-arrow" aria-hidden="true">↗</span>
        </a>)}</div>
      </section>

      <section className="topic-v3-path" aria-labelledby="evaluate-guide-heading">
        <div><span className="topic-v3-eyebrow">Put it together · Guide</span><h2 id="evaluate-guide-heading">{workbook.title}</h2><p>{workbook.description}</p></div>
        <nav aria-label="Decision tools"><a href={articlePath(workbook.slug)}>Open the workbook <span aria-hidden="true">↗</span></a><a href="/tools/#rewards">Does the annual fee pay off? <span aria-hidden="true">↗</span></a><a href="/wallet/">Wallet check-up <span aria-hidden="true">↗</span></a></nav>
      </section>
      <EditorialNewsletter />
    </main>
  );
}
