import { pageMetadata } from "@/lib/site";
import {
  TopicDirectory,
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
            Make sense of
            <br />
            <em>the details.</em>
          </h1>
          <p>
            From your first card to an unfamiliar charge. Find the subject, then
            the answer.
          </p>
          <nav aria-label="Popular starting points">
            <a href="/topics/credit-cards/choosing-a-card/">Choosing a card</a>
            <a href="/topics/payments-costs/statements-and-payment-timing/">
              Understanding your bill
            </a>
            <a href="/topics/security-disputes/suspicious-charges/">
              Checking a charge
            </a>
            <a href="/topics/credit-health/understanding-credit-reports/">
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
              <a href="/learn/statement-balance-vs-current-balance/">
                <strong>Read your first statement</strong>
                <span>
                  Know which balance you are looking at before scheduling a
                  payment.
                </span>
              </a>
            </li>
          </ol>
        </aside>
      </header>
      <TopicDirectory />
      <BrowseGuides list />
      <EditorialNewsletter />
    </main>
  );
}
