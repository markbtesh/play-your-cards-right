import {PageConnections} from "@/components/page-connections";
import {DesignPage} from "@/components/design-page";
import {pageMetadata} from "@/lib/site";
export const metadata=pageMetadata("Credit card calculators","Calculate utilization, illustrative repayment costs and rewards after annual fees.","/tools/");
export default function Page(){return <main id="main"><h1 className="route-title">Credit card calculators</h1><DesignPage page="tools"/><PageConnections topic="payments-costs"/></main>;}