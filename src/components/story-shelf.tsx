import Link from "next/link";
import { getArticles, topics } from "@/lib/content";
export function StoryShelf({topic}:{topic?:string}){
 const all=getArticles(); const related=topic?all.filter(a=>a.topic===topic):[];
 const selection=[...related,...all.filter(a=>a.image&&!related.includes(a))].slice(0,4);
 const lead=selection[0];
 return <section className={`story-shelf ${topic?"collection-stories":""}`} aria-label="Reading selection">
  <div className="publication-section-title"><span>{topic?"THE ESSENTIAL READ":"THE READING ROOM"}</span><h2>{topic?"Start with a clearer picture.":"Good questions. Useful answers."}</h2><Link href="/journal/">All stories</Link></div>
  <div className="shelf-stories">
   <article className="shelf-lead"><Link href={`/learn/${lead.slug}/`}>
    <div className="shelf-image"><img src={lead.image??"/images/card-desk.jpg"} alt="Editorial still life illustrating the guide" width="1536" height="1024" loading={topic?"eager":"lazy"}/><span>THE EXPLAINER · {lead.minutes} MIN READ</span></div>
    <div className="shelf-copy"><span className="eyebrow">{topics.find(t=>t.slug===lead.topic)?.title??"Credit explained"}</span><h3>{lead.title}</h3><p>{lead.description}</p><span className="shelf-read">Read the guide</span></div>
   </Link></article>
   <aside className="shelf-sidebar"><p className="shelf-sidebar-label">ALSO WORTH YOUR ATTENTION</p>{selection.slice(1).map(a=><article key={a.slug} className="shelf-story"><Link href={`/learn/${a.slug}/`}><div className="shelf-copy"><span className="eyebrow">{topics.find(t=>t.slug===a.topic)?.title??"Credit explained"}</span><h3>{a.title}</h3><span className="story-time">{a.minutes} min read</span></div><div className="shelf-image"><img src={a.image??"/images/card-desk.jpg"} alt="" width="1536" height="1024" loading="lazy"/></div></Link></article>)}
    <div className="shelf-source"><Link href="/methodology/">How we approach our guides</Link></div>
   </aside>
  </div>
 </section>;
}
