import {DesignPage} from "@/components/design-page";
import {pageMetadata} from "@/lib/site";
export const metadata=pageMetadata("Credit card glossary","Learn the meaning of common credit card terms with an interactive terms deck.","/glossary/");
export default function Page(){return <main id="main"><h1 className="route-title">Credit card glossary</h1><DesignPage page="glossary"/></main>;}