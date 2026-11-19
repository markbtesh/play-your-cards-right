import Link from "next/link";
import { notFound } from "next/navigation";
import { topics } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CardDesk } from "@/components/card-desk";
import { StoryShelf } from "@/components/story-shelf";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return topics.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const topic=topics.find(t=>t.slug===slug); return topic ? pageMetadata(topic.title,topic.description,`/topics/${slug}/`) : {}; }
export default async function TopicPage({ params }: Props) {
 const {slug}=await params; const topic=topics.find(t=>t.slug===slug); if(!topic) notFound();
 return <main id="main" className="topic-editorial topic-editorial-v2">
  <div className="container"><Breadcrumbs items={[{name:topic.title,path:`/topics/${slug}/`}]}/></div>
  <header className={`collection-masthead container theme-${slug}`}>
   <div className="collection-title"><p className="eyebrow">THE PLAY YOUR CARDS RIGHT GUIDE TO</p><h1>{topic.title}<span>.</span></h1></div>
   <div className="collection-intro"><h2>{topic.headline}</h2><p>{topic.description}</p></div>
  </header>
  <nav className="collection-index container" aria-label={`${topic.title} sections`}><span>IN THIS COLLECTION</span>{topic.subtopics.map(s=><a key={s.slug} href={`#${s.slug}`}>{s.title}</a>)}</nav>
  <div className="container hub-content">
   <StoryShelf topic={slug}/>
   <CardDesk initial={slug} fixed/>
   <div className="hub-field-guide"><aside><p className="eyebrow">THE FIELD GUIDE</p><h2>Get into<br/>the details.</h2><p>{topic.intro}</p><a href={topic.source}>Official source guidance</a></aside><div className="field-guide-rows">{topic.subtopics.map(sub=><section id={sub.slug} key={sub.slug}><span className="field-category">{topic.title}</span><h2>{sub.title}</h2><div className="field-answer"><p>{sub.description}</p><Link href={sub.href}>{sub.action}</Link></div></section>)}</div></div>
   <section className="editorial-note"><p className="eyebrow">WHAT TO CHECK</p>{topic.sections.map(s=><div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}</section>
   <section className="neighbor-topics"><p className="eyebrow">CONNECTED TOPICS</p>{topics.filter(t=>t.slug!==slug).map(t=><Link key={t.slug} href={`/topics/${t.slug}/`}>{t.title}</Link>)}</section>
  </div>
 </main>;
}
