import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CardArt } from "@/components/card-art";
import { EditorialArt } from "@/components/editorial-art";
import { Arrow } from "@/components/icons";
import { JournalFilter } from "@/components/journal-filter";
import { getArticles, getProfiles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import "./journal.css";

export const metadata = pageMetadata(
  "The Journal — ideas for your next move",
  "Explore thoughtful guides to choosing a card, understanding its costs, and getting comfortable with credit.",
  "/journal/",
);

export default function Journal() {
  const articles = getArticles();
  const profiles = getProfiles();
  const terms = articles.find(
    (article) => article.slug === "credit-card-terms",
  )!;
  const topics = [
    { id: "THE STARTING POINT", label: "Choosing a card" },
    { id: "SMARTER DECISIONS", label: "Costs & value" },
    { id: "CREDIT, EXPLAINED", label: "Credit basics" },
  ];
  const stories = articles.map((article, index) => ({
    slug: article.slug,
    topic: article.category,
    content: (
      <article
        className={`journal-story ${index === 0 ? "lead-story" : "support-story"}`}
      >
        <Link href={`/learn/${article.slug}/`} className="journal-story-link">
          {index === 0 ? (
            <div className="journal-cover" aria-hidden="true">
              <div className="cover-rule" />
              <span className="cover-note">
                YOUR LIFE DOESN’T COME
                <br />
                WITH A STANDARD HAND.
              </span>
              <div className="cover-cards">
                {[profiles[1], profiles[2], profiles[0]].map((profile) => (
                  <div
                    className={`cover-card cover-card-${profile.tone}`}
                    key={profile.slug}
                  >
                    <CardArt profile={profile} />
                  </div>
                ))}
              </div>
              <div className="cover-slip">
                <span>BEFORE THE BONUS</span>
                <strong>Find your fit.</strong>
                <div>
                  <span>YOUR HABITS</span>
                  <span>YOUR PRIORITIES</span>
                </div>
              </div>
              <span className="cover-index">THE OPENING READ / 01</span>
            </div>
          ) : (
            <div className="support-illustration">
              <EditorialArt kind={article.art} />
            </div>
          )}
          <div className="journal-story-copy">
            <div className="journal-story-meta">
              <span>{article.category}</span>
              <span>{article.minutes} MIN READ</span>
            </div>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <span className="journal-read">
              {index === 0 ? "Read the opening story" : "Read the story"}
              <Arrow diagonal />
            </span>
          </div>
        </Link>
      </article>
    ),
  }));
  return (
    <main id="main" className="container journal-page">
      <Breadcrumbs items={[{ name: "The Journal", path: "/journal/" }]} />
      <header className="journal-masthead">
        <div>
          <p className="eyebrow">PLAY YOUR CARDS RIGHT / THE READING ROOM</p>
          <h1>
            The Journal<span>.</span>
          </h1>
        </div>
        <div className="journal-masthead-aside">
          <span className="journal-edition">
            VOL. 01 <span>THE FIRST HAND</span>
          </span>
          <p>
            A little curiosity.
            <br />A more considered next move.
          </p>
        </div>
      </header>
      <JournalFilter stories={stories} topics={topics} />
      <section className="journal-reference" aria-labelledby="reference-title">
        <aside className="pocket-note">
          <span className="note-tab">A QUESTION TO KEEP</span>
          <span className="note-quote" aria-hidden="true">
            “
          </span>
          <h2>Would I want this card without the welcome bonus?</h2>
          <p>
            A useful place to start.
            <br />
            An even better question to come back to.
          </p>
          <Link href="/about/" className="text-link">
            Our point of view <Arrow diagonal />
          </Link>
          <span className="note-foot">PLAY YOUR CARDS RIGHT / FIELD NOTES</span>
        </aside>
        <div className="reference-content">
          <p className="eyebrow">IN THE MARGINS / QUICK REFERENCE</p>
          <h2 id="reference-title">
            The small print.
            <br />A little clearer.
          </h2>
          <p className="reference-intro">
            Three terms worth knowing before you compare.
          </p>
          <div className="reference-terms">
            {terms.sections.slice(0, 3).map((term, index) => (
              <details key={term.heading}>
                <summary>
                  <span>0{index + 1}</span>
                  <h3>{term.heading}</h3>
                  <span className="term-toggle" aria-hidden="true">
                    +
                  </span>
                </summary>
                <p>{term.body}</p>
                <Link
                  href={`/learn/${terms.slug}/#section-${index + 1}`}
                  className="text-link"
                >
                  Read the full guide <Arrow diagonal />
                </Link>
              </details>
            ))}
          </div>
          <Link href="/learn/" className="reference-library">
            Browse the learning library <Arrow />
          </Link>
        </div>
      </section>
      <section className="journal-next">
        <div>
          <p className="eyebrow">FROM READING TO YOUR NEXT MOVE</p>
          <h2>Now, put it in perspective.</h2>
        </div>
        <Link href="/compare/">
          Compare card types
          <span>
            <Arrow diagonal />
          </span>
        </Link>
      </section>
    </main>
  );
}
