import Link from "next/link";
import type { Article } from "@/lib/content";
import { EditorialArt } from "./editorial-art";
import { Arrow } from "./icons";
export function ArticleGrid({ articles }: { articles: Article[] }) {
  return (
    <div className="article-grid">
      {articles.map((article) => (
        <article className="article-preview" key={article.slug}>
          <Link href={`/learn/${article.slug}/`}>
            <EditorialArt kind={article.art} />
            <div className="article-meta">
              <span>{article.category}</span>
              <span>{article.minutes} MIN READ</span>
            </div>
            <h3>{article.title}</h3>
            <p>{article.description}</p>
            <span className="text-link">
              Read the story <Arrow />
            </span>
          </Link>
        </article>
      ))}
    </div>
  );
}
