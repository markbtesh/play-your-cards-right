import Link from "next/link";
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
      <div className="article-cover">
        <EditorialArt kind={a.art} />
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
          </nav>
        </aside>
        <article className="article-body">
          {a.sections.map((s, i) => (
            <section id={`section-${i + 1}`} key={s.heading}>
              <h2>{s.heading}</h2>
              <p>{s.body}</p>
            </section>
          ))}
          <div className="sources">
            <h3>Keep exploring</h3>
            <p>
              For official definitions and account terminology, visit the{" "}
              <a href={sourceLink} target="_blank" rel="noopener noreferrer">
                Consumer Financial Protection Bureau’s credit-card key terms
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
      <section className="topic-related"><h2>What to read next</h2><div>{getArticles().filter((item) => item.slug !== a.slug).map((item) => <Link key={item.slug} href={`/learn/${item.slug}/`}><h3>{item.title}</h3><p>{item.description}</p></Link>)}<Link href={`/topics/${a.slug === "find-your-card-fit" ? topics[0].slug : topics[3].slug}/`}><h3>Explore the full topic</h3><p>Read the related guides and account questions.</p></Link></div></section>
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
