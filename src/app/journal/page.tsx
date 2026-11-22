import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import {
  StoryCard,
  BrowseGuides,
  EditorialNewsletter,
} from "@/components/editorial";
export const metadata = pageMetadata(
  "The Journal — credit cards, costs & credit health",
  "Practical reading on card costs, account security, credit reports and rewards. Find explainers, comparisons and checklists.",
  "/journal/",
);
export default function Journal() {
  const all = getArticles();
  const pick = (s: string) => all.find((a) => a.slug === s)!;
  return (
    <main id="main" className="ed-publication ed-journal">
      <header className="ed-page-head">
        <div>
          <p className="ed-kicker">Play Your Cards Right</p>
          <h1>
            The Journal<span>.</span>
          </h1>
        </div>
        <p>
          Explainers, comparisons and checklists
          <br />
          for the accounts you use every day.
        </p>
      </header>
      <section className="ed-journal-front" aria-label="Featured reading">
        <article className="ed-front-lead">
          <StoryCard
            article={pick("statement-balance-vs-current-balance")}
            image
            feature
          />
        </article>
        <div className="ed-front-support">
          <article>
            <StoryCard article={pick("bank-text-verification")} image />
          </article>
          <article>
            <StoryCard article={pick("rewards-after-costs")} />
          </article>
        </div>
        <aside className="ed-front-brief">
          <span className="ed-kicker">Start with a question</span>
          <h2>What’s on your mind?</h2>
          <nav aria-label="Reading by situation">
            {[
              [
                "Why is my balance still on my report?",
                "utilization-after-paying",
              ],
              ["Should I keep an unused card?", "keep-or-close-a-card"],
              ["A freeze or a fraud alert?", "credit-freeze-or-fraud-alert"],
              [
                "What should we agree before sharing a card?",
                "authorized-user-agreement",
              ],
            ].map(([label, slug]) => (
              <a href={"/learn/" + slug + "/"} key={slug}>
                {label}
              </a>
            ))}
          </nav>
          <a className="ed-brief-footer" href="/learn/">
            Explore the learning library
          </a>
        </aside>
      </section>
      <BrowseGuides />
      <section className="ed-reading-path">
        <div>
          <span className="ed-kicker">Read together</span>
          <h2>Get to know your monthly bill.</h2>
          <p>
            Three connected guides to balances, payment timing and the cost of
            carrying debt.
          </p>
        </div>
        <ol>
          {[
            "statement-balance-vs-current-balance",
            "purchase-grace-period",
            "credit-card-terms",
          ].map((s) => (
            <li key={s}>
              <a href={"/learn/" + s + "/"}>{pick(s).title}</a>
            </li>
          ))}
        </ol>
      </section>
      <EditorialNewsletter />
    </main>
  );
}
