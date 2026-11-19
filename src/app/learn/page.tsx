import { ArticleGrid } from "@/components/article-grid";
import { Breadcrumbs } from "@/components/breadcrumbs";
import Link from "next/link";
import { getArticles, topics } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "The learning library",
  "Straightforward guides to card choices, annual fees, and essential credit terminology.",
  "/learn/",
);
export default function LearnPage() {
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[{ name: "Learn", path: "/learn/" }]} />
      <div className="page-intro">
        <p className="eyebrow">THE LEARNING LIBRARY</p>
        <h1>
          A little knowledge.
          <br />
          <em>A better hand.</em>
        </h1>
        <p>
          Start with the essentials. Get comfortable with the details. Make your
          next move with more perspective.
        </p>
      </div>
      <section className="library-topic-index" aria-label="Browse guides by topic"><div>{topics.map(topic=><section key={topic.slug}><h2><Link href={`/topics/${topic.slug}/`}>{topic.title}</Link></h2>{topic.subtopics.map(sub=><Link key={sub.slug} href={`/topics/${topic.slug}/#${sub.slug}`}>{sub.title}</Link>)}</section>)}</div></section>
      <ArticleGrid articles={getArticles()} />
    </main>
  );
}
