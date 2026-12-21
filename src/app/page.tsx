import {HomePage} from "@/components/home/home-page";
import "./home-v3.css";
import {pageMetadata,jsonLd,siteUrl,siteName} from "@/lib/site";
export const metadata=pageMetadata("Credit card guides with sources","Explore credit cards, rewards, payments, credit health and fraud prevention with practical guides and calculators.","/");
export default function Home(){return <main id="main"><HomePage/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd({"@context":"https://schema.org","@type":"WebSite",name:siteName,url:siteUrl})}}/></main>}
