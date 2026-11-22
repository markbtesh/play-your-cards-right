import { sourceLink, type Article } from "@/lib/content";
import { getConnections, primarySubtopic } from "@/lib/connections";
import { editorialNote } from "@/lib/editorial";
import { contextualText } from "./contextual-text";
import { ComparisonTable, StoryCard, EditorialNewsletter } from "./editorial";
export function ArticleReading({ article: a }: { article: Article }) {
  const t = getConnections().navigation.find((t) => t.slug === a.topic)!;
  const group = t.groups.find((g) => g.slug === primarySubtopic[a.slug]);
  const note = editorialNote(a);
  const used = new Set<string>();
  const related = [
    ...new Map(
      [...(group?.articles || []), ...t.articles]
        .filter((x) => x.slug !== a.slug)
        .map((x) => [x.slug, x]),
    ).values(),
  ];
  const next = related[0],
    more = related.slice(1, 3);
  const sources = a.sources || [
    { title: "Official guidance", url: a.source || sourceLink },
  ];
  return (
    <article className="ed-article">
      <header className="ed-article-hero">
        <nav className="ed-breadcrumb" aria-label="Breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <a href={t.href}>{t.title}</a>
          {group && (
            <>
              <span>/</span>
              <a href={group.href}>{group.title}</a>
            </>
          )}
        </nav>
        <div className="ed-article-intro">
          <div>
            <p className="ed-kicker">
              {t.title} <span> / </span> {note.format}
            </p>
            <h1>{a.title}</h1>
            <p className="ed-dek">{a.description}</p>
            <div className="ed-byline">
              <a href="/about/">Play Your Cards Right</a>
              <span>{a.minutes} min read</span>
              {a.sourceChecked && (
                <span>
                  Sources checked{" "}
                  <time dateTime={a.sourceChecked}>
                    {new Date(a.sourceChecked + "T12:00:00").toLocaleDateString(
                      "en-US",
                      { month: "short", day: "numeric", year: "numeric" },
                    )}
                  </time>
                </span>
              )}
            </div>
            <div className="ed-short-answer">
              <span className="ed-kicker">The short answer</span>
              <p>{note.answer}</p>
            </div>
          </div>
          <figure>
            <img
              src={a.coverImage || a.image}
              alt=""
              width="900"
              height="600"
              fetchPriority="high"
            />
            <figcaption>Illustrative editorial image</figcaption>
          </figure>
        </div>
      </header>
      <div className="ed-reading-layout">
        <aside className="ed-toc">
          <details open>
            <summary>In this guide</summary>
            <nav aria-label="Article sections">
              {a.sections.map((s, i) => (
                <a href={"#section-" + (i + 1)} key={s.heading}>
                  {s.heading}
                </a>
              ))}
              <a href="#article-sources">Sources</a>
            </nav>
          </details>
          <a className="ed-back-topic" href={group?.href || t.href}>
            More on {group?.title.toLowerCase() || t.title.toLowerCase()}
          </a>
        </aside>
        <div className="ed-reading-body">
          {note.steps && (
            <section
              className="ed-action-list"
              aria-labelledby="action-heading"
            >
              <h2 id="action-heading">Your starting checklist</h2>
              <ol>
                {note.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            </section>
          )}
          {a.sections.map((s, i) => (
            <section id={"section-" + (i + 1)} key={s.heading}>
              <h2>{s.heading}</h2>
              {s.body
                .split("\n")
                .filter(Boolean)
                .map((p, j) => (
                  <p key={j}>{contextualText(p, a.slug, used)}</p>
                ))}
              {i === 0 && <ComparisonTable slug={a.slug} />}
            </section>
          ))}
          <section className="ed-sources" id="article-sources">
            <h2>Sources & further detail</h2>
            <p>Read the original guidance behind this article.</p>
            <ul>
              {sources.map((s) => (
                <li key={s.url}>
                  <a href={s.url}>{s.title}</a>
                  <span>{new URL(s.url).hostname.replace("www.", "")}</span>
                </li>
              ))}
            </ul>
            <a href="/methodology/">Our editorial standards</a>
          </section>
          {next && (
            <aside className="ed-next-read">
              <span className="ed-kicker">A useful next read</span>
              <a href={next.href}>
                <h2>{next.title}</h2>
                <p>{next.description}</p>
                <span className="ed-text-link">Read the guide</span>
              </a>
            </aside>
          )}
        </div>
        <aside className="ed-reading-rail">
          <section>
            <span className="ed-kicker">Keep exploring</span>
            <h2>{group?.title || t.title}</h2>
            <p>{group?.description || t.description}</p>
            <a className="ed-text-link" href={group?.href || t.href}>
              Visit the subject page
            </a>
          </section>
          {t.tool.href !== "/learn/" + a.slug + "/" &&
            t.tool.href !== next?.href && (
              <a className="ed-tool-panel" href={t.tool.href}>
                <span className="ed-kicker">From reading to doing</span>
                <h3>{t.tool.title}</h3>
                <p>{t.tool.description}</p>
                <span className="ed-text-link">Take a closer look</span>
              </a>
            )}
          <section className="ed-rail-links">
            <span className="ed-kicker">In this topic</span>
            {t.groups
              .filter((g) => g.slug !== group?.slug)
              .slice(0, 3)
              .map((g) => (
                <a href={g.href} key={g.slug}>
                  {g.title}
                </a>
              ))}
          </section>
        </aside>
      </div>
      <div className="ed-page-width">
        {more.length > 0 && (
          <section className="ed-further">
            <div className="ed-section-heading">
              <h2>Another angle worth exploring.</h2>
              <a className="ed-text-link" href={t.href}>
                All {t.title.toLowerCase()}
              </a>
            </div>
            <div>
              {more.map((a) => (
                <article key={a.slug}>
                  <StoryCard article={a} />
                </article>
              ))}
            </div>
          </section>
        )}
        <EditorialNewsletter />
      </div>
    </article>
  );
}
