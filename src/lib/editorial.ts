import type { Article } from "./content";
export const editorialNotes: Record<
  string,
  {
    answer: string;
    format: "Explainer" | "Comparison" | "Checklist";
    steps?: string[];
  }
> = {
  "statement-balance-vs-current-balance": {
    format: "Comparison",
    answer:
      "The statement balance records your completed billing cycle. The current balance includes newer posted activity. Check the remaining statement amount, due date and grace-period terms before choosing a payment.",
  },
  "credit-freeze-or-fraud-alert": {
    format: "Comparison",
    answer:
      "A credit freeze restricts access to your credit report. A fraud alert asks lenders to verify your identity. Both address new-account identity theft; an unfamiliar charge on an existing card needs a separate response.",
  },
  "utilization-after-paying": {
    format: "Explainer",
    answer:
      "Your account and your credit report can show different balances because they update at different times. Compare the reporting date with the payment date before treating the difference as an error.",
  },
  "bank-text-verification": {
    format: "Checklist",
    answer:
      "Verify the claim through your issuer’s app or a number you already trust. Keep the message separate from your verification process.",
    steps: [
      "Leave the message’s links and contact details unused.",
      "Open the issuer’s app or use a trusted contact number.",
      "Review the account and retain the message if you need to report it.",
    ],
  },
  "unfamiliar-charge-checklist": {
    format: "Checklist",
    answer:
      "Start with the amount, date and merchant description, then check receipts and authorized-user activity. Report suspected unauthorized use promptly through a trusted issuer channel.",
    steps: [
      "Record the transaction details.",
      "Compare receipts and authorized-user activity.",
      "Contact the issuer through a trusted channel.",
    ],
  },
  "credit-report-error-checklist": {
    format: "Checklist",
    answer:
      "Identify the exact information you believe is wrong, explain the correction you want, and retain copies of supporting records and your dispute.",
    steps: [
      "Pinpoint the account or information in question.",
      "Prepare copies of supporting records.",
      "Track the dispute and review the response.",
    ],
  },
  "authorized-user-agreement": {
    format: "Checklist",
    answer:
      "Agree on spending, repayment, reporting and how to end the arrangement before sharing access. Check the issuer’s terms alongside your own agreement.",
  },
  "keep-or-close-a-card": {
    format: "Explainer",
    answer:
      "Weigh the account’s cost, the available credit you would lose, and your ability to manage spending. Keeping an unused card still requires reviewing its statements.",
  },
  "purchase-grace-period": {
    format: "Explainer",
    answer:
      "A purchase grace period can let you avoid purchase interest when its conditions are met. Carrying a balance can change that treatment; check your agreement before assuming new purchases are interest-free.",
  },
  "rewards-after-costs": {
    format: "Explainer",
    answer:
      "Count rewards you can realistically redeem, then subtract the fees and interest you pay. Benefits that require extra spending do not have the same value as benefits you would use anyway.",
  },
  "annual-fee-checklist": {
    format: "Checklist",
    answer:
      "Compare the annual fee with benefits you would actually use. Check restrictions, enrollment requirements and ongoing value beyond the first year.",
  },
  "find-your-card-fit": {
    format: "Checklist",
    answer:
      "Start with how you spend and repay. Compare fees, interest terms and reward restrictions before deciding which card category fits.",
  },
  "credit-card-repayment-plan": {
    format: "Checklist",
    answer:
      "List each balance, APR, minimum and due date. Work out a payment budget that fits alongside essential expenses before choosing a payoff order.",
    steps: [
      "Collect the latest statement for each account.",
      "Write down each balance, APR, minimum and due date.",
      "Set a payment budget after essential expenses.",
    ],
  },
  "debt-snowball-vs-avalanche": {
    format: "Comparison",
    answer:
      "Snowball starts with the smallest balance; avalanche starts with the highest APR. Both maintain minimum payments on the other debts and direct extra money toward a target.",
  },
  "credit-card-minimum-payments": {
    format: "Explainer",
    answer:
      "The minimum due is the required amount for that bill. It does not clear the full balance, and the statement’s payoff estimate assumes no future purchases.",
  },
  "balance-transfer-cost-checklist": {
    format: "Checklist",
    answer:
      "Compare the transfer fee, promotional deadline, rate afterward and purchase-interest treatment. Then check whether your payment budget can clear the transferred balance.",
  },
  "cant-pay-credit-card-minimum": {
    format: "Checklist",
    answer:
      "Contact the issuer promptly. Prepare what you can afford, explain what changed, ask about the terms of any help, and retain written details.",
  },
  "credit-card-terms": {
    format: "Explainer",
    answer:
      "Review the APR, grace period and transaction-specific rules together. Your cardholder agreement explains which costs and conditions apply to the account.",
  },
};
export function editorialNote(a: Article) {
  return (
    editorialNotes[a.slug] || {
      format: "Explainer" as const,
      answer: a.takeaway || a.description,
    }
  );
}
export const topicLead: Record<string, string> = {
  "debt-repayment": "credit-card-repayment-plan",
  "credit-cards": "find-your-card-fit",
  rewards: "rewards-value-plan",
  "credit-health": "credit-report-error-checklist",
  "payments-costs": "monthly-card-payment-routine",
  "security-disputes": "suspicious-alert-response-plan",
};
export const topicPrompt: Record<string, string> = {
  "credit-cards": "What do you need your card to do?",
  rewards: "What are you actually getting back?",
  "credit-health": "Understand what’s on your report.",
  "payments-costs": "Know what you owe. Know why.",
  "security-disputes": "Something doesn’t look right? Start here.",
};
