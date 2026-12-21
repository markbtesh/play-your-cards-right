import {SiteHeader} from "./site-header";
import {getConnections,primarySubtopic} from "@/lib/connections";
import DesignInteractions from "./design-interactions";
import {getArticles,topics} from "@/lib/content";
import type {Article} from "@/lib/content";
export function DesignPage({page,article,topic,children,sources}:{page:string;article?:Article;topic?:typeof topics[number];children?:React.ReactNode;sources?:React.ReactNode}){
 const connections=getConnections();
 if(page === "header") return <SiteHeader items={connections.searchItems} navigation={connections.navigation}/>;
 const current=connections.navigation.find(t=>t.slug===(article?.topic||topic?.slug));
 const group=current?.groups.find(g=>g.slug===primarySubtopic[article?.slug||""]);
 const recommendations=article?[...new Map([...(group?.articles||[]),...(current?.articles||[])].filter(a=>a.slug!==article.slug).map(a=>[a.slug,a])).values()].slice(0,3):[];
 const previews=recommendations.map(a=><a key={a.slug} href={a.href}><img src={a.image||'/redesign/card-hand-wide.webp'} alt="" width="160" height="100" loading="lazy"/><strong>{a.title}</strong><span>{a.description}</span></a>);
 return <DesignInteractions page={page} connections={connections} articles={connections.articleLinks} topics={topics} article={article&&{...article,wordCount:article.wordCount||article.sections.reduce((n,s)=>n+s.body.split(/\s+/).length,0),sections:article.sections.map(s=>({heading:s.heading,body:""}))}} topic={topic} sources={sources}
 hubLatest={topic&&<aside className="hub-reading-list"><h2>Latest in {current?.title.toLowerCase()}</h2>{current?.articles.slice().reverse().map(a=><a key={a.slug} href={a.href}><strong>{a.title}</strong><span>{a.minutes} min read</span></a>)}</aside>}
 breadcrumb={article&&<nav aria-label="Breadcrumb" className="connected-breadcrumb"><a href="/">Home</a><span>/</span><a href={current?.href}>{current?.title}</a>{group&&<><span>/</span><a href={group.href}>{group.title}</a></>}</nav>}
 sidebarReads={article&&<aside className="connected-sidebar"><h2>Related reading</h2>{previews}{current&&<a className="connected-tool" href={current.tool.href}><strong>{current.tool.title}</strong><span>{current.tool.description}</span></a>}</aside>}
 related={article&&<section className="design-related"><h2>Continue reading</h2><div>{previews}</div>{current&&<p><a href={current.href}>All {current.title.toLowerCase()}</a></p>}</section>}>{children}</DesignInteractions>;
}
