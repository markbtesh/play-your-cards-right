import type {getConnections} from '@/lib/connections';
type Topic=ReturnType<typeof getConnections>['navigation'][number];
export function MegaMenu({topic, subtopic}:{topic:Topic; subtopic:Topic['groups'][number]}){
 const posts=topic.articles.filter(a=>a.kind==='Blog post'&&a.subtopic===subtopic.slug);
 const feature=posts[0];
 return <nav className="connected-mega" aria-label={`${topic.title} menu`}>
  <div className="mega-overview"><h2><a href={subtopic.href}>{subtopic.title}</a></h2><a href={subtopic.href} className="mega-all">Explore {subtopic.title.toLowerCase()}</a><h3>Useful questions</h3>{subtopic.questions.slice(0,3).map(question=><a key={question} href={subtopic.href}>{question}</a>)}</div>
  <div className="mega-groups">
   <section className="mega-posts"><h3>In {subtopic.title}</h3><div>{posts.map(post=><a key={post.slug} href={post.href}>{post.title}<span aria-hidden="true">↗</span></a>)}</div></section>
   <section className="mega-posts"><h3>More in {topic.title}</h3><div>{topic.articles.filter(a=>a.kind==='Blog post'&&a.subtopic!==subtopic.slug).slice(0,4).map(post=><a key={post.slug} href={post.href}>{post.title}<span aria-hidden="true">↗</span></a>)}</div></section>
  </div>
  <aside className="mega-reading">{feature&&<><p className="eyebrow">Featured post</p><a href={feature.href}><img src={feature.image||'/redesign/card-hand-wide.webp'} alt="" width="320" height="180"/><h3>{feature.title}</h3></a></>}<a href="/journal/" className="connected-tool"><strong>All blog posts</strong></a></aside>
 </nav>;
}
