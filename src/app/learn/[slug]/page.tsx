import { notFound } from "next/navigation";
import { getArticle, getArticles, isBlogPost, isNewsPost, sourceLink } from "@/lib/content";
import { ArticleReading } from "@/components/article-reading";
import { pageMetadata, jsonLd, siteUrl, siteName } from "@/lib/site";
export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  if (isNewsPost(slug)) return pageMetadata(`News location for ${a.title} from Guides`, `This update moved from Guides to News: ${a.title}.`, `/news/${slug}/`);
  if (isBlogPost(slug)) return pageMetadata(`${a.title} has moved`, `The post “${a.title}” is now in the Blog.`, `/journal/${slug}/`);
  const m = pageMetadata(a.title, a.description, "/learn/" + a.slug + "/");
  return {
    ...m,
    openGraph: {
      ...m.openGraph,
      type: "article",
      images: [
        { url: a.coverImage || a.image || "/social-card.png", alt: a.title },
      ],
    },
  };
}
export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) notFound();
  if (isNewsPost(slug)) return <main id="main"><meta httpEquiv="refresh" content={`0;url=/news/${slug}/`} /><h1>This update has moved</h1><p><a href={`/news/${slug}/`}>Read {a.title} in News</a></p></main>;
  if (isBlogPost(slug)) return <main id="main"><meta httpEquiv="refresh" content={`0;url=/journal/${slug}/`} /><h1>This post has moved</h1><p><a href={`/journal/${slug}/`}>Read {a.title} in the Blog</a></p></main>;
  return (
    <main id="main">
      <ArticleReading article={a} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: a.title,
            description: a.description,
            mainEntityOfPage: siteUrl + "/learn/" + a.slug + "/",
            image: siteUrl + (a.coverImage || a.image || "/social-card.png"),
            author: {
              "@type": "Organization",
              name: siteName,
              url: siteUrl + "/about/",
            },
            publisher: { "@type": "Organization", name: siteName },
            citation: (a.sources || [{ url: a.source || sourceLink }]).map(
              (s) => s.url,
            ),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
              {
                "@type": "ListItem",
                position: 2,
                name: "Guides",
                item: siteUrl + "/learn/",
              },
              {
                "@type": "ListItem",
                position: 3,
                name: a.title,
                item: siteUrl + "/learn/" + a.slug + "/",
              },
            ],
          }),
        }}
      />
    </main>
  );
}
