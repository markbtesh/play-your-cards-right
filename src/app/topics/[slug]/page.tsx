import { notFound } from "next/navigation";
import { topics } from "@/lib/content";
import { TopicCollection } from "@/components/editorial";
import { getConnections } from "@/lib/connections";
import { pageMetadata, jsonLd, siteUrl } from "@/lib/site";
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
  return (
    <main id="main" className="ed-publication">
      <header className="ed-topic-head">
        <nav aria-label="Breadcrumb" className="ed-breadcrumb">
          <a href="/">Home</a>
          <span>/</span>
          <span>{t.title}</span>
        </nav>
        <p className="ed-kicker">{t.title}</p>
        <h1>{t.title}</h1>
        <p>{t.intro}</p>
        <nav className="ed-topic-pills" aria-label="Subtopics">
          {getConnections()
            .navigation.find((x) => x.slug === t.slug)!
            .groups.map((g) => (
              <a href={g.href} key={g.slug}>
                {g.title}
              </a>
            ))}
        </nav>
      </header>
      <TopicCollection slug={t.slug} />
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
