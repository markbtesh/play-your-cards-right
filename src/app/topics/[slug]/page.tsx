import {notFound} from "next/navigation";
import {topics} from "@/lib/content";
import {DesignPage} from "@/components/design-page";
import {pageMetadata,jsonLd,siteUrl} from "@/lib/site";
export function generateStaticParams(){return topics.map(t=>({slug:t.slug}));}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=topics.find(t=>t.slug===slug);return t?pageMetadata(t.title,t.description,"/topics/"+t.slug+"/"):{};}
export default async function Topic({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const t=topics.find(t=>t.slug===slug);if(!t)notFound();return <main id="main"><DesignPage page="hub" topic={t}/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"CollectionPage",name:t.title,description:t.description,url:siteUrl+"/topics/"+t.slug+"/"})}}/></main>}
