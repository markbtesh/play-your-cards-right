import { notFound } from "next/navigation";
import { getBlogPosts, getNewsPosts, sourceLink } from "@/lib/content";
import { ArticleReading } from "@/components/article-reading";
import { pageMetadata, jsonLd, siteUrl, siteName } from "@/lib/site";
import "./post.css";

export function generateStaticParams() {
  return [...getBlogPosts(), ...getNewsPosts()].map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = getNewsPosts().find((item) => item.slug === slug);
  if (news) return pageMetadata(`News location for ${news.title}`, `This update moved from the Blog to News: ${news.title}.`, `/news/${slug}/`);
  const post = getBlogPosts().find((item) => item.slug === slug);
  return post ? pageMetadata(post.title, post.description, `/journal/${slug}/`) : {};
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const news = getNewsPosts().find((item) => item.slug === slug);
  if (news) return <main id="main"><meta httpEquiv="refresh" content={`0;url=/news/${slug}/`} /><h1>This update has moved</h1><p><a href={`/news/${slug}/`}>Read {news.title} in News</a></p></main>;
  const post = getBlogPosts().find((item) => item.slug === slug);
  if (!post) notFound();
  return <main id="main">
    <ArticleReading article={post} kind="blog" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      mainEntityOfPage: siteUrl + `/journal/${slug}/`,
      image: siteUrl + (post.coverImage || post.image || "/social-card.png"),
      author: post.author ? { "@type": "Person", name: post.author } : { "@type": "Organization", name: siteName, url: siteUrl + "/about/" },
      publisher: { "@type": "Organization", name: siteName },
      ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
      ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
      citation: (post.sources || [{ url: post.source || sourceLink }]).map((source) => source.url),
    }) }} />
  </main>;
}
