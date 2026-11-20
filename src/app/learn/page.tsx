import {getArticles} from "@/lib/content";
import {DesignPage} from "@/components/design-page";
import {pageMetadata} from "@/lib/site";
export const metadata=pageMetadata("Credit education library","Browse guides about credit cards, rewards, credit health, payments and fraud prevention.","/learn/");
export default function Page(){return <main id="main"><h1 className="route-title">Credit education library</h1><DesignPage page="library"/><section className="library-stories"><h2>All guides</h2>{getArticles().map(a=><a href={"/learn/"+a.slug+"/"} key={a.slug}><h3>{a.title}</h3><p>{a.description}</p></a>)}</section></main>;}