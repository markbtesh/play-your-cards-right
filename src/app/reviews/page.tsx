import {PageConnections} from "@/components/page-connections";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getArticles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Evaluating credit cards",
  "Learn how to evaluate credit card fees, rewards, and terms.",
  "/reviews/",
);

export default function ReviewGuides() {
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[{ name: "Evaluating cards", path: "/reviews/" }]} />
      <div className="page-intro">
        <h1>Evaluate your options</h1>
        <p>Understand fees, rewards, and account terms before choosing a card.</p>
      </div>
      <div className="prose">
        {getArticles().filter(a=>a.topic==="credit-cards"||a.topic==="rewards").map((article) => (
          <section key={article.slug}>
            <h2><Link href={`/learn/${article.slug}/`}>{article.title}</Link></h2>
          </section>
        ))}
        <p><Link href="/compare/">Compare card types</Link></p>
      </div>
    <PageConnections topic="credit-cards"/></main>
  );
}
