import type {getConnections} from '@/lib/connections';
type Topic=ReturnType<typeof getConnections>['navigation'][number];
export function MegaMenu({topic}:{topic:Topic}){
 const feature=topic.articles.at(-1);
 return <nav className="connected-mega" aria-label={`${topic.title} menu`}>
  <div className="mega-overview"><h2><a href={topic.href}>{topic.title}</a></h2><a href={topic.href} className="mega-all">All {topic.title.toLowerCase()}</a><h3>Useful questions</h3>{topic.groups.slice(0,3).map(g=><a key={g.slug} href={g.href}>{g.questions[0]}</a>)}</div>
  <div className="mega-groups">{topic.groups.map(group=><section key={group.slug}><h3><a href={group.href}>{group.title}</a></h3><ul>{group.articles.slice(0,2).map(a=><li key={a.slug}><a href={a.href}>{a.title}</a></li>)}</ul></section>)}</div>
  <aside className="mega-reading">{feature&&<><p className="eyebrow">START READING</p><a href={feature.href}><img src={feature.image||'/redesign/card-hand-wide.webp'} alt="" width="320" height="180"/><h3>{feature.title}</h3></a></>}<a href={topic.tool.href} className="connected-tool"><strong>{topic.tool.title}</strong></a></aside>
 </nav>;
}
