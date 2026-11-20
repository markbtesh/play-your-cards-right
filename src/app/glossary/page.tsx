import glossary from "@/lib/glossary.json";
import {DesignPage} from "@/components/design-page";
import {pageMetadata} from "@/lib/site";
export const metadata=pageMetadata("Credit card glossary","Learn common credit card terms and follow each definition to a practical guide.","/glossary/");
export default function Glossary(){return <main id="main"><h1 className="route-title">Credit card glossary</h1><DesignPage page="glossary"/><section className="glossary-reference"><h2>Definitions and related reading</h2><dl>{glossary.map(t=><div key={t.slug}><dt id={t.slug}>{t.term}</dt><dd>{t.definition}<a href={t.href}>Read more about {t.term.toLowerCase()}</a></dd></div>)}</dl></section></main>}
