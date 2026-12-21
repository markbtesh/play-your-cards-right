import { subjectMoves } from "@/lib/subject-moves";
import { getConnections } from "@/lib/connections";
import { isBlogPost } from "@/lib/content";
import { notFound } from "next/navigation";
import { pageMetadata, jsonLd, siteUrl } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EditorialNewsletter } from "@/components/editorial";
import "./subject.css";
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
  if (topic && group && !moved && !group.articles.some(item => isBlogPost(item.slug) && item.topic === topic.slug)) {
    return pageMetadata(
      `${group.title}: ${topic.title}`,
      `The ${group.title.toLowerCase()} subject is now part of the ${topic.title} Blog topic.`,
      topic.href,
    );
  }
  return topic && group
    ? pageMetadata(
        moved
          ? `${group.title}: new location`
          : `${group.title}: ${topic.title}`,
        moved
          ? `The ${group.title.toLowerCase()} subject has moved to Debt & repayment. Continue to its posts and resources.`
          : `${group.description} Find blog posts, practical questions and related tools.`,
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
  if (!group.articles.some(item => isBlogPost(item.slug) && item.topic === topic.slug))
    return <main id="main" className="ed-publication"><meta httpEquiv="refresh" content={"0;url=" + topic.href} /><h1>{group.title} has moved</h1><p><a href={topic.href}>Browse {topic.title} posts</a></p></main>;
  const posts = group.articles.filter((item) => isBlogPost(item.slug) && item.topic === topic.slug);
  const lead = posts[0];
  const remaining = posts.slice(1);
  return (
    <main id="main" className="subject-page">
      <Breadcrumbs
        items={[
          { name: topic.title, path: topic.href },
          { name: group.title, path: group.href },
        ]}
      />
      <header className="subject-hero">
        <div className="subject-hero-copy"><h1>{group.title}</h1><p>{group.description.replace(/\.$/, "")}.</p></div>
      </header>
      <nav className="subject-jumps" aria-label="On this page"><a href="#subject-reading"><span>01</span> Posts</a><a href="#subject-questions"><span>02</span> Questions</a><a href="#related-subjects"><span>03</span> More</a></nav>
      <section className="subject-reading" id="subject-reading" aria-labelledby="subject-reading-title">
        <div className="subject-section-head"><div><span className="subject-eyebrow">From the Blog</span><h2 id="subject-reading-title">{lead ? "Start with a post." : "Start with the source."}</h2></div><a href="/journal/">Browse all posts <span aria-hidden="true">→</span></a></div>
        <div className="subject-reading-grid">{lead ? <a className="subject-feature" href={lead.href}><div className="subject-feature-image"><img src={lead.image} alt="" width="900" height="600" decoding="async"/><span>{lead.minutes} min read</span></div><div className="subject-feature-copy"><h3>{lead.title}</h3><p>{lead.description}</p><strong aria-hidden="true"><span>↗</span></strong></div></a> : <a className="subject-feature subject-source-feature" href={topic.source}><div className="subject-feature-copy"><span className="subject-eyebrow">Official guidance</span><h3>{topic.title}</h3><strong aria-hidden="true"><span>↗</span></strong></div></a>}
          <div className="subject-side"><a className="subject-tool" href={topic.tool.href}><span className="subject-tool-icon" aria-hidden="true">↗</span><span className="subject-eyebrow">{topic.tool.href.startsWith("/learn/") ? "Guide" : "Tool"}</span><h3>{topic.tool.title}</h3><p>{topic.tool.description}</p></a>{remaining.map(a => <a className="subject-support" href={a.href} key={a.slug}><span className="subject-eyebrow">{a.minutes} min read</span><h3>{a.title}</h3><p>{a.description}</p></a>)}</div>
        </div>
      </section>
      <section className="subject-questions" id="subject-questions" aria-labelledby="subject-questions-title"><div className="subject-section-head"><div><span className="subject-eyebrow">Before you decide</span><h2 id="subject-questions-title">Ask the right questions.</h2></div><a href={topic.source}>Official guidance <span aria-hidden="true">↗</span></a></div><ol>{group.questions.map((q,i)=><li key={q}><span aria-hidden="true">0{i+1}</span><h3>{q}</h3></li>)}</ol></section>
      <section className="subject-related" id="related-subjects" aria-labelledby="subject-related-title"><div className="subject-section-head"><div><h2 id="subject-related-title">More in {topic.title.toLowerCase()}.</h2></div></div><nav aria-label="Related subjects">{topic.groups.filter(g=>g.slug!==group.slug).map(g=><a key={g.slug} href={g.href}><div><h3>{g.title}</h3><p>{g.description}</p></div><span aria-hidden="true">↗</span></a>)}</nav></section>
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
            hasPart: posts.map((a) => ({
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
