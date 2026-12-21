import type { Article } from "@/lib/content";
import { getGuides, topics } from "@/lib/content";
import { articlePath, getConnections } from "@/lib/connections";
import { editorialNote, topicLead } from "@/lib/editorial";
import { EditorialNewsletter } from "./editorial-newsletter";
import { EditorialBrowser } from "./editorial-browser";
type Preview = Pick<
  Article,
  | "slug"
  | "title"
  | "description"
  | "topic"
  | "coverImage"
  | "image"
  | "news"
>;
export function StoryCard({
  article: a,
  image = false,
  feature = false,
  showTopic = true,
}: {
  article: Preview;
  image?: boolean;
  feature?: boolean;
  showTopic?: boolean;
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
      href={articlePath(a.slug)}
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
        {showTopic && topic && <span className="ed-kicker">{a.news ? "News · " : ""}{topic.title}</span>}
        <Heading>{a.title}</Heading>
        <p>{a.description}</p>
      </div>
    </a>
  );
}
export function BrowseGuides({ list = false }: { list?: boolean }) {
  return (
    <EditorialBrowser
      layout={list ? "list" : "grid"}
      topics={[]}
      stories={getGuides()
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
          <h2>Browse credit topics</h2>
        </div>
      </div>
      <div className="ed-topic-index ed-topic-index-v3">
        {navigation.map((t, index) => (
          <a href={t.href} key={t.slug} className="ed-topic-choice">
            <span className="ed-topic-choice-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{t.title}</h3>
            <p>{t.description}</p>
            <span className="ed-topic-choice-action">Explore the topic <span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
export function TopicCollection({ slug }: { slug: string }) {
  const t = getConnections().navigation.find((t) => t.slug === slug)!;
  const lead = getGuides().find((a) => a.slug === topicLead[slug])!;
  const others = t.articles.filter((a) => a.kind === "Guide" && a.slug !== lead.slug);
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
          <StoryCard article={lead} image feature showTopic={false} />
        </article>
        <aside className="ed-topic-rail">
          <span className="ed-kicker">Also in {t.title.toLowerCase()}</span>
          {others.slice(0, 2).map((a) => (
            <article key={a.slug}>
              <StoryCard article={a} showTopic={false} />
            </article>
          ))}
          <a className="ed-tool-panel" href={t.tool.href}>
            <h3>{t.tool.title}</h3>
            <p>{t.tool.description}</p>
          </a>
        </aside>
      </section>
      {others.length > 2 && (
        <section className="ed-topic-support">
          <h2>More in {t.title.toLowerCase()}</h2>
          <div>
            {others.slice(2).map((a) => (
              <article key={a.slug}>
                <StoryCard article={a} showTopic={false} />
              </article>
            ))}
          </div>
        </section>
      )}
      <section className="ed-subtopics">
        <div className="ed-section-heading">
          <div>
            <h2>Subtopics</h2>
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
      <h3>{caption}</h3>
      <div className="ed-table-scroll">
      <table>
        <caption className="sr-only">{caption}</caption>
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
      </div>
      <p>
        Illustrative comparison. Check your account terms and the linked
        official guidance.
      </p>
    </div>
  );
}
export { EditorialNewsletter };
