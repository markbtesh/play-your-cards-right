import { notFound } from "next/navigation";
import { getNewsPosts, sourceLink } from "@/lib/content";
import { ArticleReading } from "@/components/article-reading";
import { pageMetadata, jsonLd, siteUrl, siteName } from "@/lib/site";
import "../../journal/[slug]/post.css";

export function generateStaticParams() {
  return getNewsPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getNewsPosts().find((item) => item.slug === slug);
  return post ? pageMetadata(post.title, post.description, `/news/${slug}/`) : {};
}

export default async function NewsArticle({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getNewsPosts().find((item) => item.slug === slug);
  if (!post) notFound();
  return <main id="main">
    <ArticleReading article={post} kind="news" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: post.title,
      description: post.description,
      mainEntityOfPage: siteUrl + `/news/${slug}/`,
      image: siteUrl + (post.coverImage || post.image || "/social-card.png"),
      author: post.author ? { "@type": "Person", name: post.author } : { "@type": "Organization", name: siteName, url: siteUrl + "/about/" },
      publisher: { "@type": "Organization", name: siteName },
      datePublished: post.publishedAt,
      ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
      citation: (post.sources || [{ url: post.source || sourceLink }]).map((source) => source.url),
    }) }} />
  </main>;
}
