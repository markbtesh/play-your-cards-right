import { getArticles, topics, getProfiles } from "./content.ts";
export const articlePath = (slug: string) => `/learn/${slug}/`;
export const topicPath = (slug: string) => `/topics/${slug}/`;
export const subtopicPath = (topic: string, subtopic: string) =>
  `/topics/${topic}/${subtopic}/`;
export const glossaryPath = (term: string) =>
  "/glossary/#" + term.toLowerCase().replace(/[^a-z0-9]+/g, "-");
// Explicit editorial relationships. Order is the suggested reading order, not a ranking.
export const readingMap: Record<string, string[]> = {
  "choosing-a-card": ["find-your-card-fit", "annual-fee-checklist"],
  "sharing-an-account": [
    "authorized-user-agreement",
    "utilization-after-paying",
  ],
  "managing-an-existing-card": ["keep-or-close-a-card", "annual-fee-checklist"],
  "credit-limits": ["utilization-after-paying", "keep-or-close-a-card"],
  "applications-and-decisions": ["find-your-card-fit", "credit-card-terms"],
  "understanding-credit-reports": [
    "credit-report-error-checklist",
    "utilization-after-paying",
  ],
  "utilization-and-reporting": [
    "utilization-after-paying",
    "statement-balance-vs-current-balance",
  ],
  "credit-scores-and-changes": [
    "utilization-after-paying",
    "credit-report-error-checklist",
  ],
  "building-a-credit-history": [
    "authorized-user-agreement",
    "find-your-card-fit",
  ],
  "correcting-report-problems": [
    "credit-report-error-checklist",
    "credit-freeze-or-fraud-alert",
  ],
  "statements-and-payment-timing": [
    "statement-balance-vs-current-balance",
    "purchase-grace-period",
  ],
  "interest-and-grace-periods": [
    "purchase-grace-period",
    "statement-balance-vs-current-balance",
  ],
  "fees-and-account-terms": ["credit-card-terms", "annual-fee-checklist"],
  "autopay-and-payment-methods": [
    "statement-balance-vs-current-balance",
    "purchase-grace-period",
  ],
  "refunds-and-account-credits": [
    "statement-balance-vs-current-balance",
    "unfamiliar-charge-checklist",
  ],
  "repayment-plans": [
    "credit-card-repayment-plan",
    "credit-card-minimum-payments",
  ],
  "payoff-strategies": [
    "debt-snowball-vs-avalanche",
    "credit-card-repayment-plan",
  ],
  "minimum-payments": [
    "credit-card-minimum-payments",
    "credit-card-repayment-plan",
  ],
  "balance-transfers": [
    "balance-transfer-cost-checklist",
    "debt-snowball-vs-avalanche",
  ],
  "payment-difficulties": [
    "cant-pay-credit-card-minimum",
    "credit-card-repayment-plan",
  ],
  "earning-rules": ["rewards-after-costs", "find-your-card-fit"],
  "redemption-value": ["rewards-after-costs", "annual-fee-checklist"],
  "rewards-after-costs": ["rewards-after-costs", "annual-fee-checklist"],
  "managing-rewards": ["rewards-after-costs", "keep-or-close-a-card"],
  "reward-problems": ["rewards-after-costs", "unfamiliar-charge-checklist"],
  "suspicious-charges": [
    "unfamiliar-charge-checklist",
    "bank-text-verification",
  ],
  "scams-and-impersonation": [
    "bank-text-verification",
    "unfamiliar-charge-checklist",
  ],
  "protecting-accounts": [
    "bank-text-verification",
    "credit-freeze-or-fraud-alert",
  ],
  "identity-theft-and-credit-files": [
    "credit-freeze-or-fraud-alert",
    "credit-report-error-checklist",
  ],
  "disputes-and-recovery": [
    "unfamiliar-charge-checklist",
    "credit-report-error-checklist",
  ],
};
export const questions: Record<string, string[]> = {
  "choosing-a-card": [
    "What will you use the account for?",
    "Which costs can you identify in the agreement?",
    "How will you repay purchases?",
  ],
  "sharing-an-account": [
    "Who can make purchases?",
    "Who is responsible for paying the issuer?",
    "How will either person end the arrangement?",
  ],
  "managing-an-existing-card": [
    "Which benefits do you actually use?",
    "What would closing change about available credit?",
    "Which recurring payments need moving?",
  ],
  "credit-limits": [
    "What balance and limit are being compared?",
    "Does the issuer use a hard or soft inquiry for a request?",
    "Would more available credit change your spending?",
  ],
  "applications-and-decisions": [
    "Are you checking preliminary eligibility or submitting an application?",
    "Which terms are available to review?",
    "What does any decision notice ask you to check?",
  ],
  "understanding-credit-reports": [
    "Do you recognize every listed account?",
    "What dates and balances are shown?",
    "Which documents would explain a discrepancy?",
  ],
  "utilization-and-reporting": [
    "What is each account’s balance divided by its limit?",
    "What is the combined percentage?",
    "Does the report predate your payment?",
  ],
  "credit-scores-and-changes": [
    "Which report information changed?",
    "Are you comparing the same scoring model?",
    "Which account records can help explain the change?",
  ],
  "building-a-credit-history": [
    "Which accounts appear on your reports?",
    "How will payments stay manageable?",
    "What reporting questions should you ask before sharing an account?",
  ],
  "correcting-report-problems": [
    "Which exact item appears inaccurate?",
    "What correction are you requesting?",
    "Which records support your explanation?",
  ],
  "statements-and-payment-timing": [
    "Which billing cycle does the statement cover?",
    "What amount remains due?",
    "What payment has already been scheduled?",
  ],
  "interest-and-grace-periods": [
    "Does the account offer a purchase grace period?",
    "Have you carried a balance?",
    "How does the agreement treat different transaction types?",
  ],
  "fees-and-account-terms": [
    "Which fees apply to your intended use?",
    "Which benefits would offset an annual fee?",
    "What restrictions accompany those benefits?",
  ],
  "autopay-and-payment-methods": [
    "What amount is scheduled?",
    "When will the withdrawal happen?",
    "Has a manual payment changed the remaining amount due?",
  ],
  "refunds-and-account-credits": [
    "Has the credit actually posted?",
    "Which billing period does it affect?",
    "What payment does the issuer still require?",
  ],
  "repayment-plans": [
    "What do you owe on each account?",
    "What payment fits alongside essential expenses?",
    "When will you review the plan?",
  ],
  "payoff-strategies": [
    "Can you cover each required minimum?",
    "Which account has the highest APR?",
    "Which account has the smallest balance?",
  ],
  "minimum-payments": [
    "What minimum remains due?",
    "What assumptions are behind the statement estimate?",
    "Are new purchases offsetting your payments?",
  ],
  "balance-transfers": [
    "What fee would be added?",
    "What payment clears the balance before the promotion ends?",
    "How would new purchases be treated?",
  ],
  "payment-difficulties": [
    "What amount can you realistically pay?",
    "Which account terms do you need to clarify?",
    "What questions should you prepare before contacting the issuer?",
  ],
  "earning-rules": [
    "Which purchases are eligible?",
    "Are there categories, caps or activation requirements?",
    "Will a return change the rewards balance?",
  ],
  "redemption-value": [
    "What do the points redeem for?",
    "How much value does each point provide?",
    "Would you choose that purchase without the points?",
  ],
  "rewards-after-costs": [
    "What rewards have you actually redeemed?",
    "Which fees or interest costs reduced the return?",
    "What is the alternative without the annual fee?",
  ],
  "managing-rewards": [
    "Which rewards remain unused?",
    "What requirements apply before redemption?",
    "What happens to rewards when an account changes?",
  ],
  "reward-problems": [
    "Which earning or redemption rule applies?",
    "What records show the missing value?",
    "What explanation has the program provided?",
  ],
  "suspicious-charges": [
    "Is the transaction pending or posted?",
    "Do receipts or authorized users explain it?",
    "How will you contact the issuer through a trusted route?",
  ],
  "scams-and-impersonation": [
    "What does the message claim?",
    "What information or action is it asking for?",
    "How can you verify independently?",
  ],
  "protecting-accounts": [
    "Which alerts are enabled?",
    "How will you reach genuine support?",
    "What information would you report after an exposure?",
  ],
  "identity-theft-and-credit-files": [
    "Is the concern an existing charge or a new account?",
    "Which credit files need attention?",
    "Which recovery steps apply to the information exposed?",
  ],
  "disputes-and-recovery": [
    "What exactly are you disputing?",
    "Which documents and dates matter?",
    "How will you track follow-up and the final outcome?",
  ],
};
export const toolMap: Record<
  string,
  { title: string; href: string; description: string }
> = {
  "debt-repayment": {
    title: "Repayment calculator",
    href: "/tools/#repayment",
    description:
      "Explore a fixed monthly payment on one balance, with no new purchases. This is an illustration, not a payoff promise.",
  },
  "credit-cards": {
    title: "Compare card types",
    href: "/compare/",
    description:
      "Compare how generic card categories earn rewards, charge fees and fit different priorities.",
  },
  rewards: {
    title: "Rewards after fees",
    href: "/tools/#rewards",
    description:
      "Try an illustrative earning rate, spending level and annual fee.",
  },
  "credit-health": {
    title: "Utilization calculator",
    href: "/tools/#utilization",
    description:
      "Compare a balance with its limit. This calculation does not predict a score.",
  },
  "payments-costs": {
    title: "Understand your statement",
    href: "/learn/statement-balance-vs-current-balance/",
    description:
      "Separate the statement balance, current balance and amount still due.",
  },
  "security-disputes": {
    title: "Review an unfamiliar charge",
    href: "/learn/unfamiliar-charge-checklist/",
    description:
      "Organize the details before contacting the issuer through a trusted channel.",
  },
};
export const primarySubtopic: Record<string, string> = {
  "credit-card-repayment-plan": "repayment-plans",
  "debt-snowball-vs-avalanche": "payoff-strategies",
  "credit-card-minimum-payments": "minimum-payments",
  "balance-transfer-cost-checklist": "balance-transfers",
  "cant-pay-credit-card-minimum": "payment-difficulties",
  "find-your-card-fit": "choosing-a-card",
  "annual-fee-checklist": "rewards-after-costs",
  "credit-card-terms": "fees-and-account-terms",
  "keep-or-close-a-card": "managing-an-existing-card",
  "credit-freeze-or-fraud-alert": "identity-theft-and-credit-files",
  "credit-report-error-checklist": "correcting-report-problems",
  "purchase-grace-period": "interest-and-grace-periods",
  "statement-balance-vs-current-balance": "statements-and-payment-timing",
  "utilization-after-paying": "utilization-and-reporting",
  "authorized-user-agreement": "sharing-an-account",
  "bank-text-verification": "scams-and-impersonation",
  "unfamiliar-charge-checklist": "suspicious-charges",
  "rewards-after-costs": "rewards-after-costs",
};
export function getConnections() {
  const articles = getArticles();
  const articleLinks = articles.map((a) => ({
    slug: a.slug,
    title: a.title,
    description: a.description,
    category: a.category,
    topic: a.topic,
    image: a.coverImage || a.image,
    minutes: a.minutes,
    wordCount: a.wordCount,
    sourceChecked: a.sourceChecked,
    href: articlePath(a.slug),
    subtopic: primarySubtopic[a.slug],
  }));
  const navigation = topics.map((t) => ({
    ...t,
    href: topicPath(t.slug),
    tool: toolMap[t.slug],
    groups: t.subtopics.map((s) => ({
      ...s,
      href: subtopicPath(t.slug, s.slug),
      questions: questions[s.slug] || [],
      articles: (readingMap[s.slug] || [])
        .map((id) => articleLinks.find((a) => a.slug === id)!)
        .filter(Boolean),
    })),
    articles: articleLinks.filter((a) => a.topic === t.slug),
  }));
  const aliases: Record<string, string> = {};
  const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const add = (label: string, url: string) => {
    aliases[key(label)] = url;
  };
  for (const a of articleLinks) add(a.title, a.href);
  for (const t of navigation) {
    add(t.title, t.href);
    for (const g of t.groups) add(g.title, g.href);
  }
  for (const p of getProfiles()) {
    add(p.label, "/cards/" + p.slug + "/");
    add(p.name, "/cards/" + p.slug + "/");
  }
  for (const [label, url] of Object.entries({
    "First & secured cards": "/topics/credit-cards/choosing-a-card/",
    "Credit limits & building credit": "/topics/credit-cards/credit-limits/",
    "Suspicious charges & card fraud":
      "/topics/security-disputes/suspicious-charges/",
    "A credit freeze or a fraud alert?": "/learn/credit-freeze-or-fraud-alert/",
    "Repayment & getting help": "/topics/debt-repayment/payment-difficulties/",
    "Something wrong on your credit report?":
      "/learn/credit-report-error-checklist/",
    "Disputes & reporting errors":
      "/topics/credit-health/correcting-report-problems/",
    "Travel rewards or cash back?": "/compare/",
    "Fees versus real value": "/learn/rewards-after-costs/",
    "The interest-free window your next purchase may depend on":
      "/learn/purchase-grace-period/",
  }))
    add(label, url);
  const searchItems = [
    ...articleLinks.map((a) => ({
      title: a.title,
      description: a.description,
      href: a.href,
      kind: "Guide",
    })),
    ...navigation.flatMap((t) => [
      {
        title: t.title,
        description: t.description,
        href: t.href,
        kind: "Topic",
      },
      ...t.groups.map((g) => ({
        title: g.title,
        description: g.description,
        href: g.href,
        kind: t.title,
      })),
    ]),
    ...Object.values(toolMap).map((t) => ({ ...t, kind: "Tool" })),
    ...[
      {
        title: "Wallet check-up",
        description:
          "Explore balances, limits and fees across a hypothetical wallet.",
        href: "/wallet/",
      },
      {
        title: "Glossary",
        description: "Definitions of common credit card terms.",
        href: "/glossary/",
      },
    ].map((t) => ({ ...t, kind: "Reference" })),
  ];
  const home = {
    lead: articleLinks.find(
      (a) => a.slug === "statement-balance-vs-current-balance",
    )!,
    security: articleLinks.find((a) => a.slug === "bank-text-verification")!,
    report: articleLinks.find(
      (a) => a.slug === "credit-report-error-checklist",
    )!,
  };
  return { navigation, articleLinks, aliases, searchItems, home };
}
export const contextualLinks = [
  { phrase: "payoff strategies", href: "/learn/debt-snowball-vs-avalanche/" },
  {
    phrase: "repayment-plan guide",
    href: "/learn/credit-card-repayment-plan/",
  },
  {
    phrase: "payment-difficulties guide",
    href: "/learn/cant-pay-credit-card-minimum/",
  },
  {
    phrase: "balance transfer",
    href: "/learn/balance-transfer-cost-checklist/",
  },
  { phrase: "purchase grace period", href: "/learn/purchase-grace-period/" },
  { phrase: "authorized user", href: "/learn/authorized-user-agreement/" },
  {
    phrase: "statement balance",
    href: "/learn/statement-balance-vs-current-balance/",
  },
  { phrase: "utilization", href: "/learn/utilization-after-paying/" },
  { phrase: "annual fee", href: "/learn/annual-fee-checklist/" },
  {
    phrase: "credit report",
    href: "/topics/credit-health/understanding-credit-reports/",
  },
  {
    phrase: "identity theft",
    href: "/topics/security-disputes/identity-theft-and-credit-files/",
  },
  {
    phrase: "minimum payment",
    href: "/topics/debt-repayment/minimum-payments/",
  },
  { phrase: "credit freeze", href: "/learn/credit-freeze-or-fraud-alert/" },
  { phrase: "rewards", href: "/learn/rewards-after-costs/" },
];
