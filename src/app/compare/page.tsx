import {PageConnections} from "@/components/page-connections";
import {DesignPage} from "@/components/design-page";
import {pageMetadata} from "@/lib/site";
export const metadata=pageMetadata("Compare credit card types","Compare rewards, fees and restrictions across generic credit card categories.","/compare/");
export default function Page(){return <main id="main"><h1 className="route-title">Compare credit card types</h1><DesignPage page="compare"/><PageConnections topic="credit-cards"/></main>;}