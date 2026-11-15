import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { cardFactsChecked, cardReviews, cashBackMatchup } from "@/lib/content";
import { pageMetadata } from "@/lib/site";

const title = "Citi Double Cash vs. Wells Fargo Active Cash";
export const metadata = pageMetadata(
  title,
  "Compare annual fees, how each card earns its 2% base rewards rate, and the trade-offs.",
  cashBackMatchup,
);

export default function CashBackComparison() {
  return (
    <main id="main" className="container interior">
      <Breadcrumbs items={[{ name: "Compare", path: "/compare/" }, { name: title, path: cashBackMatchup }]} />
      <div className="page-intro">
        <h1>{title}</h1>
        <p>Both cards have a $0 annual fee. Active Cash earns its full base rate on eligible net purchases. Double Cash splits its rewards between buying and paying.</p>
        <p className="fine-print">Issuer terms checked {cardFactsChecked}</p>
      </div>
      <div className="prose">
        <table className="review-table">
          <thead><tr><th scope="col">Card</th><th scope="col">Annual fee</th><th scope="col">Base rewards</th></tr></thead>
          <tbody>
            {cardReviews.map((card) => (
              <tr key={card.slug}>
                <th scope="row"><Link href={`/reviews/${card.slug}/`}>{card.name}</Link></th>
                <td>{card.annualFee}</td>
                <td>{card.rewards}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <h2>What could tip the decision?</h2>
        <p>At the same eligible spending and with full payment and cash redemption, the base cash back can be the same. Compare current interest terms, redemption options and any benefits you expect to use.</p>
        <ul>{cardReviews.map((card) => <li key={card.slug}><a href={card.issuerUrl}>{card.name} issuer terms</a></li>)}</ul>
        <p><Link href="/reviews/">Browse the cash back roundup</Link></p>
      </div>
    </main>
  );
}
