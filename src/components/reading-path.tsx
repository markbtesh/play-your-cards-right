import Link from "next/link";
import { getArticles, topics } from "@/lib/content";
import { EditorialArt } from "./editorial-art";

export function ReadingPath({ current }: { current: string }) {
  const topicSlug = getArticles().find(a => a.slug === current)?.topic ?? (current === "annual-fee-checklist" ? "rewards" : current === "credit-card-terms" ? "payments-costs" : current);
  const topic = topics.find(t => t.slug === topicSlug) ?? topics[0];
  const reads = getArticles().filter(a => a.slug !== current).sort((a,b)=>Number(b.topic===topic.slug)-Number(a.topic===topic.slug)).slice(0,3);
  return <section className="reading-path" aria-labelledby="next-read-title">
    <div className="section-heading"><div><p className="eyebrow">KEEP YOUR MOMENTUM</p><h2 id="next-read-title">Your next useful read.</h2></div><Link href="/learn/">Browse all guides</Link></div>
    <div className="reading-grid">{reads.map(a => <Link className="reading-card" key={a.slug} href={`/learn/${a.slug}/`}>{(a.coverImage||a.image)?<img className="reading-photo" src={a.coverImage||a.image} alt="Editorial credit education still life" width="1536" height="1024" loading="lazy"/>:<EditorialArt kind={a.art}/>}<div><span className="read-meta">GUIDE · {a.minutes} MIN READ</span><h3>{a.title}</h3><p>{a.description}</p></div></Link>)}<div className="reading-topic"><p className="eyebrow">GO A LITTLE DEEPER</p><h3>{topic.title}</h3><p>{topic.description}</p><Link href={`/topics/${topic.slug}/`}>Explore the topic</Link></div></div>
  </section>;
}
