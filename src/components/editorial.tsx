import type { Article } from "@/lib/content";
import { getArticles, topics } from "@/lib/content";
import { getConnections } from "@/lib/connections";
import { editorialNote, topicLead } from "@/lib/editorial";
import { EditorialNewsletter } from "./editorial-newsletter";
import { EditorialBrowser } from "./editorial-browser";
type Preview = Pick<
  Article,
  | "slug"
  | "title"
  | "description"
  | "minutes"
  | "topic"
  | "coverImage"
  | "image"
>;
export function StoryCard({
  article: a,
  image = false,
  feature = false,
}: {
  article: Preview;
  image?: boolean;
  feature?: boolean;
}) {
  const topic = topics.find((t) => t.slug === a.topic);
  const Heading = feature ? "h2" : "h3";
  return (
    <a
      className={
        "ed-story" +
        (feature ? " ed-story-feature" : "") +
        (image ? " ed-story-photo" : "")
      }
      href={"/learn/" + a.slug + "/"}
    >
      {image && (
        <img
          src={a.coverImage || a.image}
          alt=""
          width="900"
          height="600"
          loading={feature ? "eager" : "lazy"}
        />
      )}
      <div className="ed-story-copy">
        <span className="ed-kicker">{topic?.title}</span>
        <Heading>{a.title}</Heading>
        <p>{a.description}</p>
        <span className="ed-story-meta">
          {a.minutes} min read <span aria-hidden="true">·</span> Read guide
        </span>
      </div>
    </a>
  );
}
export function BrowseGuides({ list = false }: { list?: boolean }) {
  return (
    <EditorialBrowser
      layout={list ? "list" : "grid"}
      topics={topics}
      stories={getArticles()
        .slice()
        .reverse()
        .map((a) => ({
          slug: a.slug,
          topic: a.topic!,
          title: a.title,
          description: a.description,
          content: <StoryCard article={a} />,
        }))}
    />
  );
}
export function TopicDirectory() {
  const { navigation } = getConnections();
  return (
    <section className="ed-directory">
      <div className="ed-section-heading">
        <div>
          <span className="ed-kicker">Explore by subject</span>
          <h2>Find a clearer starting point.</h2>
        </div>
      </div>
      <div className="ed-topic-index">
        {navigation.map((t) => (
          <section key={t.slug}>
            <h3>
              <a href={t.href}>{t.title}</a>
            </h3>
            <ul>
              {t.groups.map((g) => (
                <li key={g.slug}>
                  <a href={g.href}>{g.title}</a>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </section>
  );
}
export function TopicCollection({ slug }: { slug: string }) {
  const t = getConnections().navigation.find((t) => t.slug === slug)!;
  const lead = getArticles().find((a) => a.slug === topicLead[slug])!;
  const others = t.articles.filter((a) => a.slug !== lead.slug);
  return (
    <>
      {slug === "debt-repayment" && (
        <section className="ed-debt-start" aria-labelledby="debt-start">
          <div>
            <span className="ed-kicker">Choose your starting point</span>
            <h2 id="debt-start">What do you need to work through?</h2>
          </div>
          <nav aria-label="Repayment situations">
            {[
              ["I need a realistic plan", "credit-card-repayment-plan"],
              ["I’m comparing payoff methods", "debt-snowball-vs-avalanche"],
              ["I can’t cover the minimum", "cant-pay-credit-card-minimum"],
              [
                "I’m considering a balance transfer",
                "balance-transfer-cost-checklist",
              ],
            ].map(([label, slug]) => (
              <a key={slug} href={"/learn/" + slug + "/"}>
                {label}
              </a>
            ))}
          </nav>
        </section>
      )}
      <section className="ed-topic-feature">
        <article>
          <StoryCard article={lead} image feature />
        </article>
        <aside className="ed-topic-rail">
          <span className="ed-kicker">Also in {t.title.toLowerCase()}</span>
          {others.slice(0, 2).map((a) => (
            <article key={a.slug}>
              <StoryCard article={a} />
            </article>
          ))}
          <a className="ed-tool-panel" href={t.tool.href}>
            <span className="ed-kicker">Put it into practice</span>
            <h3>{t.tool.title}</h3>
            <p>{t.tool.description}</p>
            <span className="ed-text-link">
              Open {slug === "security-disputes" ? "the checklist" : "the tool"}
            </span>
          </a>
        </aside>
      </section>
      {others.length > 2 && (
        <section className="ed-topic-support">
          <h2>More in {t.title.toLowerCase()}</h2>
          <div>
            {others.slice(2).map((a) => (
              <article key={a.slug}>
                <StoryCard article={a} />
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="ed-subtopics">
        <div className="ed-section-heading">
          <div>
            <span className="ed-kicker">Go deeper</span>
            <h2>Find the question you came with.</h2>
          </div>
          <a className="ed-text-link" href="/learn/">
            Browse all guides
          </a>
        </div>
        {t.groups.map((g) => (
          <section className="ed-subtopic-row" key={g.slug} id={g.slug}>
            <div>
              <h3>
                <a href={g.href}>{g.title}</a>
              </h3>
              <p>{g.description}</p>
            </div>
            <ul>
              {g.articles.map((a) => (
                <li key={a.slug}>
                  <a href={a.href}>{a.title}</a>
                  <span>{a.minutes} min</span>
                </li>
              ))}
            </ul>
            <a className="ed-small-link" href={g.href}>
              View subject
            </a>
          </section>
        ))}
      </section>
      <section className="ed-topic-basics">
        <span className="ed-kicker">Before you go further</span>
        <h2>{t.sections[0].title}</h2>
        <p>{t.sections[0].text}</p>
        <a className="ed-text-link" href={t.source}>
          Read the official guidance
        </a>
      </section>
      <EditorialNewsletter />
    </>
  );
}
export function ComparisonTable({ slug }: { slug: string }) {
  let caption = "",
    heads: string[] = [],
    rows: string[][] = [];
  if (slug === "statement-balance-vs-current-balance") {
    caption = "Two balances, two different snapshots";
    heads = ["", "Statement balance", "Current balance"];
    rows = [
      [
        "What it records",
        "The completed billing cycle",
        "More recent posted account activity",
      ],
      [
        "In this example",
        "$840 at the April 5 close",
        "$1,060 after a $220 purchase posts",
      ],
      [
        "What to check",
        "Remaining statement amount and payment deadline",
        "New activity, payments and pending transactions",
      ],
    ];
  } else if (slug === "credit-freeze-or-fraud-alert") {
    caption = "Credit freeze and initial fraud alert";
    heads = ["", "Credit freeze", "Initial fraud alert"];
    rows = [
      [
        "What it does",
        "Restricts access to your credit report",
        "Asks lenders to verify your identity",
      ],
      [
        "Where to place it",
        "Each nationwide bureau separately",
        "One bureau, which notifies the other two",
      ],
      ["How long it lasts", "Until you lift it", "One year; can be renewed"],
      ["Cost", "Free to place or lift", "Free"],
    ];
  } else if (slug === "debt-snowball-vs-avalanche") {
    caption = "Same accounts. Different first target.";
    heads = ["", "Snowball", "Avalanche"];
    rows = [
      ["Starts with", "Smallest outstanding balance", "Highest current APR"],
      [
        "In this example",
        "$600 account at 18% APR",
        "$2,400 account at 29% APR",
      ],
      [
        "Other accounts",
        "Keep required minimum payments",
        "Keep required minimum payments",
      ],
      [
        "Main trade-off",
        "Earlier account closures; may cost more interest",
        "Targets the highest rate; first payoff may take longer",
      ],
    ];
  } else return null;
  return (
    <div className="ed-table-wrap">
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>
            {heads.map((h, i) => (
              <th scope="col" key={i}>
                {h || <span className="sr-only">Feature</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) =>
                i === 0 ? (
                  <th scope="row" key={i}>
                    {cell}
                  </th>
                ) : (
                  <td key={i}>{cell}</td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Illustrative comparison. Check your account terms and the linked
        official guidance.
      </p>
    </div>
  );
}
export { EditorialNewsletter };
