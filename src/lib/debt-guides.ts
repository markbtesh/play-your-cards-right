import type { Article } from "./content";
const budget = {
  title: "Consumer.gov: making a budget",
  url: "https://consumer.gov/your-money/making-budget",
};
const toolkit = {
  title: "CFPB: Your Money, Your Goals worksheets",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
};
const strategies = {
  title: "CFPB: how to reduce your debt",
  url: "https://www.consumerfinance.gov/archive/blog/how-reduce-your-debt/",
};
const worksheet = {
  title: "CFPB: reducing debt worksheet",
  url: "https://www.consumerfinance.gov/documents/5782/cfpb_ymyg-toolkit_reducing-debt-worksheet.pdf",
};
const minimum = {
  title: "CFPB: understanding the three-year repayment estimate",
  url: "https://www.consumerfinance.gov/ask-cfpb/a-box-on-my-credit-card-bill-says-that-i-will-pay-off-the-balance-in-three-years-if-i-pay-a-certain-amount-what-does-that-mean-do-i-have-to-pay-that-much-if-i-pay-that-much-and-make-new-purchases-will-i-still-owe-nothing-after-three-years-en-36/",
};
const agreement = {
  title: "CFPB: credit card agreement basics",
  url: "https://www.consumerfinance.gov/data-research/credit-card-data/know-you-owe-credit-cards/",
};
const transferFee = {
  title: "CFPB: balance transfer fees",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-balance-transfer-fee-can-a-balance-transfer-fee-be-charged-on-a-zero-percent-interest-rate-offer-en-53/",
};
const transferPurchases = {
  title: "CFPB: purchase interest after a balance transfer",
  url: "https://www.consumerfinance.gov/ask-cfpb/do-i-pay-interest-on-new-purchases-after-i-get-a-zero-or-low-rate-balance-transfer-en-49/",
};
const assistance = {
  title: "CFPB: when you cannot pay your credit card bill",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-should-i-do-if-i-cant-pay-my-credit-card-bills-en-1697/",
};
const counseling = {
  title: "CFPB: counseling, settlement and consolidation compared",
  url: "https://www.consumerfinance.gov/ask-cfpb/what-is-the-difference-between-credit-counseling-and-debt-settlement-debt-consolidation-or-credit-repair-en-1449/",
};
const ftc = {
  title: "FTC: finding legitimate debt help",
  url: "https://consumer.ftc.gov/articles/how-get-out-debt",
};
const draft: Omit<
  Article,
  "topic" | "category" | "sourceChecked" | "relatedProfile" | "art" | "minutes"
>[] = [
  {
    slug: "credit-card-repayment-plan",
    title: "Build a credit card repayment plan you can actually follow",
    description:
      "Put balances, rates, minimums and payment dates in one place. Then work out what fits your budget.",
    takeaway:
      "Start with a complete account list and a realistic payment budget. The plan needs to fit your cash flow before you choose which balance to tackle first.",
    image: "/images/statements-desk.webp",
    sources: [budget, toolkit],
    sections: [
      {
        heading: "Start with the accounts, not a payoff date",
        body: "Open the latest statement for each account. Record the balance, purchase APR, minimum payment, due date and any promotional end date. Note separate transaction balances where different rates apply. A total balance is useful, but it does not show which payment is due first or which rate is about to change.\nUse one row per account and date the list. Keep account identifiers out of shared worksheets. The CFPB toolkit includes debt logs, bill calendars and cash-flow tools if you prefer a prepared worksheet.",
      },
      {
        heading: "Find the payment budget you can sustain",
        body: "Compare take-home income with housing, food, utilities, transport, other essential expenses and existing commitments. Include irregular bills you already know about. Consumer.gov recommends building a written budget from your bills and income records, then comparing actual spending with the plan each month.\nFor an illustration, suppose $3,200 of monthly income leaves $350 after non-card spending and planned savings. If the combined card minimums are $210, that leaves $140 for additional card payments. The $350 is the total card budget; adding $140 to it again would double-count the extra money. These invented figures illustrate the worksheet, not a recommended budget.",
      },
      {
        heading: "Separate a payment shortfall from a strategy choice",
        body: "If the available amount does not cover the required minimums, choosing between payoff methods does not resolve the shortfall. Use the payment-difficulties guide to prepare an issuer conversation. If you can cover the minimums, compare payoff strategies for directing any extra payment.\nKeep timing visible too. A budget that balances over a whole month can still run short before payday. Add income dates beside due dates before scheduling withdrawals.",
      },
      {
        heading: "Review the plan against the next statement",
        body: "After payments post, update each balance and the remaining amount due. Compare actual spending with the budget and record new fees or rate changes. Adjust the plan when income or expenses change instead of treating the original payment amount as permanent.\nThe repayment calculator can illustrate one fixed-rate balance with no new purchases. Its assumptions are narrower than a real wallet with several rates, changing minimums or promotional terms. Use the result as a scenario to inspect, rather than a promised finish date.",
      },
    ],
  },
  {
    slug: "debt-snowball-vs-avalanche",
    title: "Debt snowball vs. avalanche: which balance goes first?",
    description:
      "Compare the smallest-balance and highest-interest approaches using the same accounts and payment budget.",
    takeaway:
      "Snowball targets the smallest balance. Avalanche targets the highest APR. Both keep minimum payments on the other debts and direct extra money toward one target.",
    image: "/images/card-desk.webp",
    sources: [strategies, worksheet],
    sections: [
      {
        heading: "First separate minimums from the extra payment",
        body: "Write down each balance, APR and required minimum. Establish the amount available for all debt payments before ranking accounts. These methods address where extra money goes; they are not a reason to skip another account’s minimum.\nIf the minimums themselves are unaffordable, start with payment difficulties. The highest-rate-versus-smallest-balance decision comes after that immediate question.",
      },
      {
        heading: "The avalanche begins with the highest rate",
        body: "The highest-interest method directs the extra payment to the debt with the highest interest rate while maintaining minimums on the others. Once that balance is cleared, move the available payment to the next-highest rate. The CFPB describes this as a way to tackle costlier debt first.\nThe rate matters independently of the balance. A smaller account can have the highest APR, so ordering by balance and ordering by rate sometimes produce the same first target.",
      },
      {
        heading: "The snowball begins with the smallest balance",
        body: "The snowball method targets the smallest debt while keeping minimum payments on the others. When it is repaid, its payment joins the money directed at the next-smallest balance. Clearing accounts sooner may make progress more visible. The trade-off is that a higher-rate debt may remain outstanding longer.",
      },
      {
        heading: "Compare the same example both ways",
        body: "Consider three fictional accounts: $600 at 18% APR, $2,400 at 29% APR and $4,000 at 22% APR. After all minimums are covered, another $100 is available. Snowball sends it to the $600 account. Avalanche sends it to the $2,400 account.\nThat identifies a starting order, not a payoff forecast. A full comparison also needs the payment rules, interest calculations and future activity. An expiring promotional rate can change the order, so record its end date rather than treating today’s APR as permanent.",
      },
      {
        heading: "Choose an order and a review point",
        body: "Use the CFPB worksheet to write down the approach you intend to follow. Revisit it when a balance clears, a promotional period ends or your payment budget changes. Keep the total payment budget consistent when comparing scenarios so that a larger payment does not get mistaken for a better method.",
      },
    ],
  },
  {
    slug: "credit-card-minimum-payments",
    title: "What minimum payments do—and what they leave unpaid",
    description:
      "Understand the minimum due, the statement’s repayment estimate and why the balance may take longer to clear.",
    takeaway:
      "The minimum payment is the required amount shown for that bill. It is different from a fixed payoff plan, and paying it can leave interest-bearing debt outstanding.",
    image: "/images/statements-desk.webp",
    sources: [minimum, agreement],
    sections: [
      {
        heading: "Use the amount on the current statement",
        body: "Find the minimum due and the payment deadline on the latest bill. Read them separately from the statement balance and current balance. The minimum is an account requirement; it is not an estimate of what clears the whole balance. Missing it can lead to a late fee and violate the account agreement.\nDo not build a permanent plan around a percentage remembered from a previous bill. Check the current requirement and any payments already credited toward it.",
      },
      {
        heading: "Read the repayment comparison carefully",
        body: "Your statement may compare paying only minimums with a monthly amount estimated to repay the balance in three years. The CFPB explains that these estimates are based on the statement balance and exclude future purchases. A three-year illustration is not the minimum you are required to pay or a guarantee that later spending will also be cleared.\nIf the minimum falls as the balance falls, continuing to pay only that smaller amount can extend repayment. Compare the statement’s estimate with a payment you can sustain rather than assuming a lower required payment means the plan is finished.",
      },
      {
        heading: "Distinguish a payment from progress on principal",
        body: "Here is simplified arithmetic: start with $1,000, add $20 of interest and subtract a $50 payment. With no other activity, the result is $970. Only $30 of that payment reduced the starting balance. This illustration does not calculate a real issuer’s interest or minimum-payment formula.\nNow add $80 of new purchases to that same illustration. The resulting balance is $1,050. Making a payment and seeing the balance rise can coexist when new activity outweighs the reduction.",
      },
      {
        heading: "Turn the bill into a next step",
        body: "Compare the required minimum, your planned payment and any scheduled withdrawal before making another payment. Track interest and new spending on the following statement. Use the repayment-plan guide to bring multiple accounts together. If the minimum does not fit your available budget, move to the payment-difficulties guide rather than relying on a calculator to solve a cash-flow shortfall.",
      },
    ],
  },
  {
    slug: "balance-transfer-cost-checklist",
    title: "A balance transfer needs a payoff plan, not just a low rate",
    description:
      "Work through the transfer fee, promotional deadline and purchase-interest rules before comparing the cost.",
    takeaway:
      "Compare the transfer fee, the time available to repay and the rate afterward. A zero promotional rate can still come with fees and different rules for new purchases.",
    image: "/images/card-desk.webp",
    sources: [transferFee, transferPurchases, counseling],
    sections: [
      {
        heading: "Write down the complete terms",
        body: "Record the amount you would move, the transfer fee, promotional rate, end date and rate that applies afterward. Check whether the request has a separate deadline and how the fee affects the amount you need to repay. The CFPB confirms that a zero-percent rate does not prevent an issuer from charging a balance-transfer fee.\nA lower rate is only part of the comparison. The total cost also depends on how much you repay during the promotion and what remains afterward.",
      },
      {
        heading: "Do the fee arithmetic before comparing payments",
        body: "Suppose a fictional transfer moves $3,000 with a 3% fee. The fee is $90. If it is added to the balance, the amount to clear is $3,090. Dividing that by 15 equal monthly payments gives $206. This assumes zero interest throughout those 15 payments, no new activity and no other charges.\nThat arithmetic is not an account offer or an approval prediction. Confirm how many actual payment opportunities fall before the promotional end date. If your budget only supports $150 per month, fifteen payments total $2,250, leaving $840 under these simplified assumptions.",
      },
      {
        heading: "Keep purchase treatment separate",
        body: "A transfer’s promotional APR may not apply to new purchases. The CFPB warns that carrying a transferred balance can cause purchases to accrue interest even when the transfer itself has a zero rate. Review the purchase grace period and account-specific terms before using the same account for spending.\nKeep a written record of the promotion’s end date and check the first statement against the terms you read.",
      },
      {
        heading: "Compare the alternative on total cost",
        body: "Set the same monthly payment budget beside the cost of keeping the existing balance. Include the fee and any remaining balance after the promotion. A consolidation loan is a different product; compare its fees, rate and term as well. The CFPB notes that a lower monthly consolidation payment can reflect a longer repayment period, potentially increasing overall cost.\nIf the workable payment is below the required minimums, begin with assistance rather than assuming another account will make the debt affordable.",
      },
    ],
  },
  {
    slug: "cant-pay-credit-card-minimum",
    title: "Can’t make the minimum payment? Prepare the issuer conversation",
    description:
      "Organize what you can pay, what changed and the questions to ask about assistance before the next deadline.",
    takeaway:
      "Contact the issuer promptly if you cannot make the minimum. Explain what you can afford, ask about the terms of any assistance, and keep a written record.",
    image: "/images/credit-report-review.webp",
    sources: [assistance, ftc, counseling],
    sections: [
      {
        heading: "Make contact before the problem grows",
        body: "The CFPB recommends contacting the card company as soon as you believe you cannot make the minimum. You do not need to wait until the account is already overdue to ask about help. Use the number on your card or statement, or a trusted route in the issuer’s app.\nExplain why paying is difficult, the amount you can afford and when you expect normal payments to become possible. Requesting help does not guarantee a program, a rate reduction or a particular credit-reporting outcome.",
      },
      {
        heading: "Have a short account summary ready",
        body: "Prepare the current balance, minimum due, deadline and any payment already scheduled. Beside them, record the amount available after essential expenses. Separate a one-time timing issue from an ongoing monthly shortfall.\nFor example, a note could read: “The minimum is $120. I can pay $70 this month. My income changed on this date, and I need to discuss what happens next.” The figures are illustrative; the useful part is making the shortfall and timing clear instead of committing to an amount you cannot sustain.",
      },
      {
        heading: "Ask what an arrangement would change",
        body: "Ask about the payment amount, interest rate, fees, duration, account use and credit reporting. Confirm what happens when assistance ends or if a payment is missed. Ask whether an existing autopay instruction needs changing and request the terms in writing before relying on the arrangement.\nKeep the conversation date, the representative’s name or reference number, and the agreed next action. Compare the written terms with your understanding of the call.",
      },
      {
        heading: "Understand the kind of help being offered",
        body: "Credit counseling, debt settlement and consolidation are different services. Counseling can include a budget review and discussion of a debt management plan. Ask about fees and services; nonprofit status alone does not establish that help is free or suitable.\nDebt settlement can involve being asked to stop paying creditors and carries risks. Review the CFPB and FTC guidance before signing a service contract. For a complicated situation, a qualified counselor can review the whole budget and explain options that a general article cannot select for you.",
      },
    ],
  },
];
export const debtGuides: Article[] = draft.map((a) => ({
  ...a,
  coverImage: a.image,
  topic: "debt-repayment",
  category: "DEBT & REPAYMENT",
  sourceChecked: "2026-11-22",
  relatedProfile: "cash-back",
  art: "steps",
  minutes: Math.max(
    2,
    Math.ceil(
      a.sections.reduce((n, s) => n + s.body.split(/\s+/).length, 0) / 220,
    ),
  ),
}));
