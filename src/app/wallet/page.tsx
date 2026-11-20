import {PageConnections} from "@/components/page-connections";
import {DesignPage} from "@/components/design-page";
import {pageMetadata} from "@/lib/site";
export const metadata=pageMetadata("Wallet check-up","Explore how balances, limits and annual fees fit together across a hypothetical wallet.","/wallet/");
export default function Page(){return <main id="main"><DesignPage page="wallet"/><PageConnections topic="credit-health"/></main>;}