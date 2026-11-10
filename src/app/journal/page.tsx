import { ArticleGrid } from "@/components/article-grid";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "The journal",
  "Ideas, perspectives, and reading from Play Your Cards Right.",
  "/journal/",
);
export default function Journal() {
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[{ name: "The journal", path: "/journal/" }]} />
      <div className="page-intro">
        <p className="eyebrow">THE JOURNAL · FIRST EDITION</p>
        <h1>
          Worth a moment
          <br />
          <em>of your time.</em>
        </h1>
        <p>
          Our opening collection explores a simple idea: understanding your
          choices is the first step to making better ones.
        </p>
      </div>
      <ArticleGrid articles={getArticles()} />
    </main>
  );
}
