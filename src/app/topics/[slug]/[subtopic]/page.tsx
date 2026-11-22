import { subjectMoves } from "@/lib/subject-moves";
import { getConnections } from "@/lib/connections";
import { getArticle } from "@/lib/content";
import { editorialNote } from "@/lib/editorial";
import { notFound } from "next/navigation";
import { pageMetadata, jsonLd, siteUrl } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { StoryCard, EditorialNewsletter } from "@/components/editorial";
export function generateStaticParams() {
  return [
    ...getConnections().navigation.flatMap((t) =>
      t.groups.map((g) => ({ slug: t.slug, subtopic: g.slug })),
    ),
    ...Object.keys(subjectMoves).map((path) => {
      const [slug, subtopic] = path.split("/");
      return { slug, subtopic };
    }),
  ];
}
async function find(params: Promise<{ slug: string; subtopic: string }>) {
  const original = await params;
  const moved = subjectMoves[original.slug + "/" + original.subtopic];
  const p = moved || original;
  const topic = getConnections().navigation.find((t) => t.slug === p.slug);
  const group = topic?.groups.find((g) => g.slug === p.subtopic);
  return { topic, group, moved };
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; subtopic: string }>;
}) {
  const { topic, group, moved } = await find(params);
  return topic && group
    ? pageMetadata(
        moved
          ? `${group.title} — new location`
          : `${group.title} — ${topic.title}`,
        moved
          ? `The ${group.title.toLowerCase()} subject has moved to Debt & repayment. Continue to its guides and resources.`
          : `${group.description} Find practical questions, source-linked guides and related tools.`,
        group.href,
      )
    : {};
}
export default async function Subtopic({
  params,
}: {
  params: Promise<{ slug: string; subtopic: string }>;
}) {
  const { topic, group, moved } = await find(params);
  if (!topic || !group) notFound();
  if (moved)
    return (
      <>
        <meta httpEquiv="refresh" content={"0;url=" + group.href} />
        <main id="main" className="ed-publication">
          <header className="ed-topic-head">
            <p className="ed-kicker">Updated subject location</p>
            <h1>{group.title} has moved.</h1>
            <p>This subject is now part of Debt & repayment.</p>
            <a href={group.href} className="ed-text-link">
              Continue to {group.title.toLowerCase()}
            </a>
          </header>
        </main>
      </>
    );
  const lead = group.articles[0];
  const article = getArticle(lead.slug)!;
  return (
    <main id="main" className="ed-publication ed-subtopic-page">
      <Breadcrumbs
        items={[
          { name: topic.title, path: topic.href },
          { name: group.title, path: group.href },
        ]}
      />
      <header className="ed-subtopic-head">
        <div>
          <p className="ed-kicker">{topic.title}</p>
          <h1>{group.title}</h1>
          <p>{group.description}.</p>
        </div>
        <nav aria-label="On this page">
          <a href="#subject-reading">Recommended reading</a>
          <a href="#subject-questions">Questions to consider</a>
          <a href="#related-subjects">Related subjects</a>
        </nav>
      </header>
      <section className="ed-subtopic-lead" id="subject-reading">
        <article>
          <span className="ed-kicker">Begin with this guide</span>
          <StoryCard article={lead} image feature />
        </article>
        <aside>
          <span className="ed-kicker">A useful starting point</span>
          <h2>What to understand first</h2>
          <p className="ed-answer-text">{editorialNote(article).answer}</p>
          <a className="ed-text-link" href={lead.href}>
            Read the explanation
          </a>
          {group.articles.slice(1).map((a) => (
            <article className="ed-support-read" key={a.slug}>
              <StoryCard article={a} />
            </article>
          ))}
        </aside>
      </section>
      <section className="ed-question-section" id="subject-questions">
        <div>
          <span className="ed-kicker">Before you take the next step</span>
          <h2>
            Three questions
            <br />
            to work through.
          </h2>
          <a className="ed-text-link" href={topic.source}>
            Consult the official guidance
          </a>
        </div>
        <ol>
          {group.questions.map((q, i) => (
            <li key={q}>
              <h3>{q}</h3>
              <a
                href={
                  group.articles[Math.min(i, group.articles.length - 1)].href
                }
              >
                Read the relevant guide
              </a>
            </li>
          ))}
        </ol>
      </section>
      <section className="ed-subject-bottom">
        <a className="ed-tool-panel" href={topic.tool.href}>
          <span className="ed-kicker">Put it into practice</span>
          <h2>{topic.tool.title}</h2>
          <p>{topic.tool.description}</p>
          <span className="ed-text-link">Take a closer look</span>
        </a>
        <nav id="related-subjects" aria-label="Related subjects">
          <span className="ed-kicker">More in {topic.title.toLowerCase()}</span>
          {topic.groups
            .filter((g) => g.slug !== group.slug)
            .map((g) => (
              <a key={g.slug} href={g.href}>
                <strong>{g.title}</strong>
                <span>{g.description}</span>
              </a>
            ))}
        </nav>
      </section>
      <EditorialNewsletter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: group.title,
            description: group.description,
            url: siteUrl + group.href,
            hasPart: group.articles.map((a) => ({
              "@type": "Article",
              headline: a.title,
              url: siteUrl + a.href,
            })),
          }),
        }}
      />
    </main>
  );
}
