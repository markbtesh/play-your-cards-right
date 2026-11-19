import Link from "next/link";
import { ReadingPath } from "@/components/reading-path";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EditorialArt } from "@/components/editorial-art";
import { Arrow } from "@/components/icons";
import { getArticle, getArticles, sourceLink, topics } from "@/lib/content";
import { jsonLd, pageMetadata, siteName, siteUrl } from "@/lib/site";
export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const a = getArticle((await params).slug);
  return a ? pageMetadata(a.title, a.description, `/learn/${a.slug}/`) : {};
}
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const a = getArticle((await params).slug);
  if (!a) notFound();
  const topicSlug = a.topic ?? (a.slug === "find-your-card-fit" ? "credit-cards" : a.slug === "annual-fee-checklist" ? "rewards" : "payments-costs");
  const topic = topics.find(t=>t.slug===topicSlug)!;
  const nextQuestions = topic.subtopics.slice(0, a.sections.length);
  return (
    <main id="main" className="container interior">
      <Breadcrumbs
        items={[
          { name: "Learn", path: "/learn/" },
          { name: a.title, path: `/learn/${a.slug}/` },
        ]}
      />
      <header className="article-header">
        <p className="eyebrow">{a.category}</p>
        <h1>{a.title}</h1>
        <p>{a.description}</p>
        <div className="byline">
          <span className="byline-mark">♠</span>
          <div>
            <Link href="/about/">Play Your Cards Right</Link>
            <span>Learning library · {a.minutes} min read</span>
          </div>
        </div>
      </header>
      {a.takeaway&&<aside className="article-big-takeaway"><span>THE TAKEAWAY</span><p>{a.takeaway}</p></aside>}
      <div className="article-cover">
        <img className="article-editorial-photo" src={a.image??"/images/card-desk.jpg"} alt="A blank navy card, notebook and laptop on a sunlit desk" width="1536" height="1024" />
      </div>
      <div className="article-layout">
        <aside className="article-toc">
          <p className="eyebrow">IN THIS GUIDE</p>
          <nav aria-label="On this page">
            {a.sections.map((s, i) => (
              <a href={`#section-${i + 1}`} key={s.heading}>
                {s.heading}
              </a>
            ))}
          </nav><div className="article-sidebar-topic"><p className="eyebrow">MORE IN {topic.title.toUpperCase()}</p>{topic.subtopics.map(sub=><Link key={sub.slug} href={`/topics/${topic.slug}/#${sub.slug}`}>{sub.title}</Link>)}</div>
        </aside>
        <article className="article-body">
          {a.sections.map((s, i) => (
            <section id={`section-${i + 1}`} key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
              {nextQuestions[i] && <aside className="article-next-question"><p>Related question</p><Link href={`/topics/${topicSlug}/#${nextQuestions[i].slug}`}>{nextQuestions[i].title}</Link></aside>}
            </section>
          ))}
          <div className="sources">
            <h3>Keep exploring</h3>
            <p>
              For official definitions and account terminology, visit the{" "}
              <a href={a.source??sourceLink} target="_blank" rel="noopener noreferrer">
                official source guidance for this article
              </a>
              . Always check current issuer documents before applying.
            </p>
            <p>
              This guide offers a general decision framework, not individualized
              financial advice.
            </p>
          </div>
          <Link className="button primary" href={`/cards/${a.relatedProfile}/`}>
            Explore a card type <Arrow />
          </Link>
        </article>
      </div>
      <ReadingPath current={a.slug}/>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            mainEntityOfPage: new URL(`/learn/${a.slug}/`, siteUrl).href,
            author: {
              "@type": "Organization",
              name: siteName,
              url: new URL("/about/", siteUrl).href,
            },
            publisher: { "@type": "Organization", name: siteName },
          }),
        }}
      />
    </main>
  );
}
