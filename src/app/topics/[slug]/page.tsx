import Link from "next/link";
import { notFound } from "next/navigation";
import { topics } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { EditorialArt } from "@/components/editorial-art";
import { ReadingPath } from "@/components/reading-path";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return topics.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const topic=topics.find(t=>t.slug===slug); return topic ? pageMetadata(topic.title,topic.description,`/topics/${slug}/`) : {}; }
export default async function TopicPage({ params }: Props) {
 const {slug}=await params; const topic=topics.find(t=>t.slug===slug); if(!topic) notFound();
 const feature = slug === "credit-health" ? {label:"Start with your credit report",href:"#reporting"} : slug === "security-disputes" ? {label:"An unfamiliar charge? Start here.",href:"#suspicious-charges"} : topic.links[0];
 return <main id="main" className="topic-editorial">
  <div className="container"><Breadcrumbs items={[{name:topic.title,path:`/topics/${slug}/`}]}/></div>
  <header className={`topic-masthead container theme-${slug}`}><div><p className="eyebrow">THE {topic.title.toUpperCase()} EDIT</p><h1>{topic.headline}</h1><p className="topic-deck">{topic.description}</p><div className="topic-pills">{topic.subtopics.map(s=><a key={s.slug} href={`#${s.slug}`}>{s.title}</a>)}</div></div><div className="topic-visual"><EditorialArt kind={topic.art}/><span>PLAY YOUR CARDS RIGHT</span></div></header>
  <div className="container hub-content">
   <section className="hub-feature"><div className="hub-feature-copy"><p className="eyebrow">START HERE</p><h2>{feature.label}</h2><p>{topic.intro}</p><Link href={feature.href} className="editorial-button">Find your starting point</Link></div><aside><span className="eyebrow">IN THIS TOPIC</span>{topic.subtopics.map(s=><a key={s.slug} href={`#${s.slug}`}><span>{s.title}</span><span aria-hidden="true">+</span></a>)}</aside></section>
   <div className="section-heading"><div><p className="eyebrow">FIND YOUR STARTING POINT</p><h2>The questions behind the topic.</h2></div><p>Explore one part at a time.</p></div>
   <div className="subtopic-grid">{topic.subtopics.map(sub=><section id={sub.slug} key={sub.slug} className="subtopic-card"><span className="subtopic-mark" aria-hidden="true">{slug==='security-disputes'?'♧':slug==='credit-health'?'◇':'♠'}</span><h2>{sub.title}</h2><p>{sub.description}</p><Link href={sub.href}>{sub.action}</Link></section>)}</div>
   <section className="hub-notebook"><div><p className="eyebrow">THE DETAILS MATTER</p><h2>Before you make your next move.</h2><a href={topic.source}>Consult the official guidance</a></div><div>{topic.sections.map(s=><section key={s.title}><h3>{s.title}</h3><p>{s.text}</p></section>)}</div></section>
   <ReadingPath current={slug}/>
   <section className="neighbor-topics"><p className="eyebrow">CONNECTED TOPICS</p>{topics.filter(t=>t.slug!==slug).map(t=><Link key={t.slug} href={`/topics/${t.slug}/`}>{t.title}</Link>)}</section>
  </div>
 </main>;
}
