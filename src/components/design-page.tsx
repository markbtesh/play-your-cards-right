import DesignInteractions from "./design-interactions";
import {getArticles,topics} from "@/lib/content";
import type {Article} from "@/lib/content";
export function DesignPage({page,article,topic,children,sources}:{page:string;article?:Article;topic?:typeof topics[number];children?:React.ReactNode;sources?:React.ReactNode}){
 return <DesignInteractions page={page} articles={getArticles()} topics={topics} article={article} topic={topic} sources={sources} related={article&&<section className="design-related"><h2>Continue reading</h2><div>{getArticles().filter(a=>a.slug!==article.slug).sort((a,b)=>Number(b.topic===article.topic)-Number(a.topic===article.topic)).slice(0,3).map(a=><a key={a.slug} href={'/learn/'+a.slug+'/'}><img src={a.image||'/redesign/card-hand-wide.png'} alt="" width="160" height="100" loading="lazy"/><strong>{a.title}</strong><span>{a.description}</span></a>)}</div></section>}>{children}</DesignInteractions>;
}
