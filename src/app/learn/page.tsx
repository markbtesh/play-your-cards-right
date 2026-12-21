import { pageMetadata } from "@/lib/site";
import {
  BrowseGuides,
  EditorialNewsletter,
} from "@/components/editorial";
export const metadata = pageMetadata(
  "Credit education library",
  "Browse guides about credit cards, rewards, credit health, payments, debt repayment and fraud prevention.",
  "/learn/",
);
export default function Page() {
  return (
    <main id="main" className="ed-publication">
      <header className="ed-library-head">
        <div>
          <p className="ed-kicker">The learning library</p>
          <h1>
            Credit card guides
          </h1>
          <p>
            Step-by-step plans for decisions, payment routines, debt, credit reports and account security.
          </p>
          <nav aria-label="Popular starting points">
            <a href="/learn/find-your-card-fit/">Choosing a card</a>
            <a href="/learn/monthly-card-payment-routine/">
              Understanding your bill
            </a>
            <a href="/learn/suspicious-alert-response-plan/">
              Checking a charge
            </a>
            <a href="/learn/credit-report-review-routine/">
              Reading your report
            </a>
          </nav>
        </div>
        <aside className="ed-library-starter">
          <span className="ed-kicker">New to the subject?</span>
          <h2>Start with the essentials.</h2>
          <ol>
            <li>
              <a href="/learn/find-your-card-fit/">
                <strong>Choose your starting point</strong>
                <span>
                  Find the card category that fits how you spend and repay.
                </span>
              </a>
            </li>
            <li>
              <a href="/learn/credit-card-terms/">
                <strong>Understand the agreement</strong>
                <span>
                  Get familiar with APR, grace periods and balance transfers.
                </span>
              </a>
            </li>
            <li>
              <a href="/learn/monthly-card-payment-routine/">
                <strong>Understand payment timing</strong>
                <span>
                  Match the statement, due date and grace-period rules.
                </span>
              </a>
            </li>
          </ol>
        </aside>
      </header>
      <BrowseGuides list />
      <EditorialNewsletter />
    </main>
  );
}
