import Link from "next/link";
import { notFound } from "next/navigation";
import { topics } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CardDesk } from "@/components/card-desk";
import { StoryShelf } from "@/components/story-shelf";
import { ReadingPath } from "@/components/reading-path";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() { return topics.map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: Props) { const { slug } = await params; const topic=topics.find(t=>t.slug===slug); return topic ? pageMetadata(topic.title,topic.description,`/topics/${slug}/`) : {}; }
export default async function TopicPage({ params }: Props) {
 const {slug}=await params; const topic=topics.find(t=>t.slug===slug); if(!topic) notFound();
 return <main id="main" className="topic-editorial topic-editorial-v2">
  <div className="container"><Breadcrumbs items={[{name:topic.title,path:`/topics/${slug}/`}]}/></div>
  <header className={`topic-masthead container theme-${slug}`}><div><p className="eyebrow">THE {topic.title.toUpperCase()} EDIT</p><h1>{topic.headline}</h1><p className="topic-deck">{topic.description}</p><div className="topic-pills">{topic.subtopics.map(s=><a key={s.slug} href={`#${s.slug}`}>{s.title}</a>)}</div></div><div className="topic-visual topic-photo"><img src={slug === "security-disputes" ? "/images/security-desk.jpg" : "/images/card-desk.jpg"} alt={slug === "security-disputes" ? "A blank card, phone and key on a blue desk" : "Reviewing an unbranded card beside a notebook and laptop"} width="1536" height="1024"/><span>THE {topic.title.toUpperCase()} COLLECTION</span></div></header>
  <div className="container hub-content">
   <StoryShelf topic={slug}/>
   <CardDesk initial={slug} fixed/>
   <div className="hub-field-guide"><aside><p className="eyebrow">THE FIELD GUIDE</p><h2>Get into<br/>the details.</h2><p>{topic.intro}</p><a href={topic.source}>Official source guidance</a></aside><div className="field-guide-rows">{topic.subtopics.map(sub=><section id={sub.slug} key={sub.slug}><details><summary><span><span className="field-category">{topic.title}</span><h2>{sub.title}</h2></span><span className="field-toggle" aria-hidden="true">+</span></summary><div className="field-answer"><p>{sub.description}</p><Link href={sub.href}>{sub.action}</Link></div></details></section>)}</div></div>
   <section className="editorial-note"><p className="eyebrow">WHAT TO CHECK</p>{topic.sections.map(s=><div key={s.title}><h3>{s.title}</h3><p>{s.text}</p></div>)}</section>
   <ReadingPath current={slug}/>
   <section className="neighbor-topics"><p className="eyebrow">CONNECTED TOPICS</p>{topics.filter(t=>t.slug!==slug).map(t=><Link key={t.slug} href={`/topics/${t.slug}/`}>{t.title}</Link>)}</section>
  </div>
 </main>;
}
