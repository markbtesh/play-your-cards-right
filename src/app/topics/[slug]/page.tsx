import Link from "next/link";
import { notFound } from "next/navigation";
import { topics } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return topics.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const topic = topics.find((item) => item.slug === slug);
  return topic ? pageMetadata(topic.title, topic.description, `/topics/${slug}/`) : {};
}
export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = topics.find((item) => item.slug === slug);
  if (!topic) notFound();
  return (
    <main id="main" className="container interior topic-page">
      <Breadcrumbs items={[{ name: topic.title, path: `/topics/${slug}/` }]} />
      <div className="page-intro"><h1>{topic.title}</h1><p>{topic.description}</p></div>
      <div className="topic-layout">
        <article className="prose">
          <p>{topic.intro}</p>
          {topic.sections.map((section) => <section key={section.title}><h2>{section.title}</h2><p>{section.text}</p></section>)}
          <p><a href={topic.source}>Read the official source guidance</a></p>
        </article>
        <aside className="topic-guides"><h2>Explore this topic</h2>{topic.links.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</aside>
      </div>
      <section className="topic-related"><h2>Continue learning</h2><div>{topics.filter((item) => item.slug !== slug).map((item) => <Link key={item.slug} href={`/topics/${item.slug}/`}><h3>{item.title}</h3><p>{item.description}</p></Link>)}</div></section>
    </main>
  );
}
