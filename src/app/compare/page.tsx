import Link from "next/link";
import { Comparison } from "@/components/comparison";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cashBackMatchup, getProfiles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Compare card types",
  "Compare credit-card categories side by side: intended use, rewards, costs, and questions to ask.",
  "/compare/",
);
export default function ComparePage() {
  return (
    <main id="main" className="container interior compare-page">
      <Breadcrumbs items={[{ name: "Compare", path: "/compare/" }]} />
      <div className="page-intro">
        <h1>Compare card types</h1>
        <p>Compare rewards, costs, and restrictions side by side. Use the arrows to browse each deck, or choose a card type from its menu.</p>
      </div>
      <Comparison profiles={getProfiles()} />
      <p className="comparison-product-link"><Link href={cashBackMatchup} className="text-link">Compare Citi Double Cash and Wells Fargo Active Cash</Link></p>
      <p className="fine-print comparison-note">
        This comparison describes general categories, not specific issuer
        products. Terms and eligibility vary by card. No application or
        affiliate offers are active.
      </p>
    </main>
  );
}
