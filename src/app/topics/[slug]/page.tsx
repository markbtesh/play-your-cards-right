import { notFound } from "next/navigation";
import { getBlogPosts, getGuides, topics } from "@/lib/content";
import { EditorialNewsletter } from "@/components/editorial";
import { articlePath } from "@/lib/connections";
import { topicLead } from "@/lib/editorial";
import { pageMetadata, jsonLd, siteUrl } from "@/lib/site";
import "./topic.css";
export function generateStaticParams() {
  return topics.map((t) => ({ slug: t.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = topics.find((t) => t.slug === slug);
  return t
    ? pageMetadata(t.title, t.description, "/topics/" + t.slug + "/")
    : {};
}
export default async function Topic({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const t = topics.find((t) => t.slug === slug);
  if (!t) notFound();
  const posts = getBlogPosts().filter((item) => item.topic === slug);
  const guide = getGuides().find((item) => item.slug === topicLead[slug])!;
  return (
    <main id="main" className="topic-v3">
      <nav className="topic-breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/journal/">Blog</a><span aria-hidden="true">/</span><span>{t.title}</span></nav>
      <header className="topic-v3-hero"><div><h1>{t.title}<span>.</span></h1><p>{t.intro}</p><a className="topic-v3-primary" href="#topic-posts">Explore the posts <span aria-hidden="true">↓</span></a></div><aside><span>Start here</span><a href={posts[0] ? articlePath(posts[0].slug) : "/journal/"}>{posts[0]?.title || "All posts"} <span aria-hidden="true">↗</span></a></aside></header>
      <section className="topic-v3-subjects" id="topic-posts" aria-labelledby="topic-posts-heading"><div className="topic-v3-section-head"><h2 id="topic-posts-heading">{posts.length > 1 ? "More posts" : "Posts"}</h2>{!posts.length && <p>No posts yet.</p>}</div><div className="topic-v3-grid">{(posts.length > 1 ? posts.slice(1) : posts).map((post,index)=><a href={articlePath(post.slug)} key={post.slug} className="topic-v3-card"><span className="topic-v3-number">{String(index+1).padStart(2,"0")}</span><h3>{post.title}</h3><p>{post.description}</p><span className="topic-v3-arrow" aria-hidden="true">↗</span></a>)}</div></section>
      <section className="topic-v3-path" aria-labelledby="topic-guide-heading"><div><span className="topic-v3-eyebrow">Guide</span><h2 id="topic-guide-heading">{guide.title}</h2><p>{guide.description}</p></div><nav aria-label="Related Guides"><a href={articlePath(guide.slug)}>Open this Guide <span aria-hidden="true">↗</span></a><a href="/learn/">Browse all Guides <span aria-hidden="true">↗</span></a></nav></section>
      <section className="topic-v3-source"><div><span className="topic-v3-eyebrow">Source</span><h2>{t.sections[0].title}</h2><p>{t.sections[0].text}</p></div><a href={t.source}>Read official guidance <span aria-hidden="true">↗</span></a></section>
      <EditorialNewsletter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLd({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: t.title,
            description: t.description,
            url: siteUrl + "/topics/" + t.slug + "/",
          }),
        }}
      />
    </main>
  );
}
