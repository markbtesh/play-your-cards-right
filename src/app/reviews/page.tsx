import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cardReviews, cashBackMatchup } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "No-annual-fee cash back credit cards",
  "Compare two U.S. flat-rate cash back credit cards and read how their rewards work.",
  "/reviews/",
);

export default function ReviewsPage() {
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[{ name: "Card reviews", path: "/reviews/" }]} />
      <div className="page-intro">
        <h1>Two ways to earn 2% cash back</h1>
        <p>Two U.S. cards with a $0 annual fee and a 2% base rewards rate on eligible purchases. The difference is when you earn it.</p>
        <Link href={cashBackMatchup} className="text-link">Compare both cards side by side</Link>
      </div>
      <div className="prose">
        {cardReviews.map((card) => (
          <section key={card.slug}>
            <h2><Link href={`/reviews/${card.slug}/`}>{card.name} review</Link></h2>
            <p>{card.rewards}. {card.summary}</p>
          </section>
        ))}
        <p>At $500 a month in eligible purchases, a 2% rate yields $120 a year before interest and other fees, assuming full payment and cash redemption. This roundup covers the two cards above. Check the issuer’s current APR and fees if you expect to carry a balance.</p>
      </div>
    </main>
  );
}
