import { ArticleGrid } from "@/components/article-grid";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getArticles } from "@/lib/content";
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
      <ArticleGrid articles={getArticles()} />
    </main>
  );
}
