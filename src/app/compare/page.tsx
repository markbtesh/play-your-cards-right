import Link from "next/link";
import { cashBackMatchup } from "@/lib/content";
import { Comparison } from "@/components/comparison";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { getProfiles } from "@/lib/content";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata(
  "Compare card types",
  "Compare credit-card categories side by side: intended use, rewards, costs, and questions to ask.",
  "/compare/",
);
export default function ComparePage() {
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[{ name: "Compare", path: "/compare/" }]} />
      <div className="page-intro">
        <p className="eyebrow">PUT YOUR OPTIONS IN PERSPECTIVE</p>
        <h1>
          The details.
          <br />
          <em>Side by side.</em>
        </h1>
        <p>
          Pick two card types. See how their priorities differ, and find the
          questions worth asking.
        </p>
      </div>
      <p><Link href={cashBackMatchup} className="text-link">Compare Citi Double Cash and Wells Fargo Active Cash</Link></p>
      <Comparison profiles={getProfiles()} />
      <p className="fine-print comparison-note">
        This comparison describes general categories, not specific issuer
        products. Terms and eligibility vary by card. No application or
        affiliate offers are active.
      </p>
    </main>
  );
}
