import { getArticles, topics, getProfiles, isBlogPost, isNewsPost } from "./content.ts";
export const articlePath = (slug: string) =>
  `/${isNewsPost(slug) ? "news" : isBlogPost(slug) ? "journal" : "learn"}/${slug}/`;
export const topicPath = (slug: string) => `/topics/${slug}/`;
export const subtopicPath = (topic: string, subtopic: string) =>
  `/topics/${topic}/${subtopic}/`;
export const glossaryPath = (term: string) =>
  "/glossary/#" + term.toLowerCase().replace(/[^a-z0-9]+/g, "-");
// Explicit editorial relationships. Order is the suggested reading order, not a ranking.
export const readingMap: Record<string, string[]> = {
  "choosing-a-card": ["find-your-card-fit", "annual-fee-checklist", "card-comparison-workbook", "credit-card-rates-fees-box", "college-credit-card-agreements-2026"],
  "sharing-an-account": [
    "authorized-user-agreement",
    "utilization-after-paying",
  ],
  "managing-an-existing-card": ["keep-or-close-a-card", "annual-fee-checklist"],
  "credit-limits": ["utilization-after-paying", "keep-or-close-a-card", "credit-limit-increase-questions"],
  "applications-and-decisions": ["find-your-card-fit", "credit-card-terms", "card-application-denied-next-steps", "cfpb-card-trends-update-2026"],
  "understanding-credit-reports": [
    "credit-report-error-checklist",
    "utilization-after-paying",
    "credit-report-review-routine",
  ],
  "utilization-and-reporting": [
    "utilization-after-paying",
    "statement-balance-vs-current-balance",
    "lower-limit-higher-utilization",
  ],
  "credit-scores-and-changes": [
    "utilization-after-paying",
    "credit-report-error-checklist",
    "why-credit-scores-differ",
  ],
  "building-a-credit-history": [
    "authorized-user-agreement",
    "find-your-card-fit",
  ],
  "correcting-report-problems": [
    "credit-report-error-checklist",
    "credit-freeze-or-fraud-alert",
    "late-payment-on-credit-report",
  ],
  "statements-and-payment-timing": [
    "statement-balance-vs-current-balance",
    "purchase-grace-period",
    "monthly-card-payment-routine",
  ],
  "interest-and-grace-periods": [
    "purchase-grace-period",
    "statement-balance-vs-current-balance",
    "interest-after-grace-period",
  ],
  "fees-and-account-terms": ["credit-card-terms", "annual-fee-checklist"],
  "autopay-and-payment-methods": [
    "statement-balance-vs-current-balance",
    "purchase-grace-period",
    "autopay-payment-did-not-post",
  ],
  "refunds-and-account-credits": [
    "statement-balance-vs-current-balance",
    "unfamiliar-charge-checklist",
    "refund-after-statement",
  ],
  "repayment-plans": [
    "credit-card-repayment-plan",
    "credit-card-minimum-payments",
    "multi-card-payoff-calendar",
  ],
  "payoff-strategies": [
    "debt-snowball-vs-avalanche",
    "credit-card-repayment-plan",
    "which-card-to-pay-first",
  ],
  "minimum-payments": [
    "credit-card-minimum-payments",
    "credit-card-repayment-plan",
  ],
  "balance-transfers": [
    "balance-transfer-cost-checklist",
    "debt-snowball-vs-avalanche",
    "balance-transfer-payoff-check",
  ],
  "payment-difficulties": [
    "cant-pay-credit-card-minimum",
    "credit-card-repayment-plan",
    "prepare-hardship-call",
  ],
  "earning-rules": ["rewards-after-costs", "find-your-card-fit", "flat-rate-vs-category-rewards"],
  "redemption-value": ["rewards-after-costs", "annual-fee-checklist", "rewards-redemption-value-changes"],
  "rewards-after-costs": ["rewards-after-costs", "annual-fee-checklist", "rewards-value-plan"],
  "managing-rewards": ["rewards-after-costs", "keep-or-close-a-card", "rewards-before-closing-card"],
  "reward-problems": ["rewards-after-costs", "unfamiliar-charge-checklist"],
  "suspicious-charges": [
    "unfamiliar-charge-checklist",
    "bank-text-verification",
    "suspicious-alert-response-plan",
  ],
  "scams-and-impersonation": [
    "bank-text-verification",
    "unfamiliar-charge-checklist",
    "clicked-card-alert-link",
    "fake-card-issuer-call",
  ],
  "protecting-accounts": [
    "bank-text-verification",
    "credit-freeze-or-fraud-alert",
    "lost-card-first-steps",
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
// Each Blog post has a practical Guide; only closely connected posts get a next read.
export const blogReadingPaths: Record<string, { guide: string; next?: string }> = {
  "annual-fee-checklist": { guide: "rewards-value-plan", next: "rewards-after-costs" },
  "keep-or-close-a-card": { guide: "card-comparison-workbook" },
  "credit-freeze-or-fraud-alert": { guide: "suspicious-alert-response-plan", next: "bank-text-verification" },
  "purchase-grace-period": { guide: "monthly-card-payment-routine" },
  "statement-balance-vs-current-balance": { guide: "monthly-card-payment-routine", next: "refund-after-statement" },
  "utilization-after-paying": { guide: "credit-report-review-routine", next: "lower-limit-higher-utilization" },
  "authorized-user-agreement": { guide: "credit-report-review-routine" },
  "bank-text-verification": { guide: "suspicious-alert-response-plan", next: "clicked-card-alert-link" },
  "unfamiliar-charge-checklist": { guide: "suspicious-alert-response-plan", next: "bank-text-verification" },
  "rewards-after-costs": { guide: "rewards-value-plan", next: "rewards-redemption-value-changes" },
  "credit-card-minimum-payments": { guide: "credit-card-repayment-plan", next: "prepare-hardship-call" },
  "credit-limit-increase-questions": { guide: "card-comparison-workbook" },
  "rewards-redemption-value-changes": { guide: "rewards-value-plan" },
  "lower-limit-higher-utilization": { guide: "credit-report-review-routine" },
  "refund-after-statement": { guide: "monthly-card-payment-routine", next: "purchase-grace-period" },
  "prepare-hardship-call": { guide: "cant-pay-credit-card-minimum" },
  "clicked-card-alert-link": { guide: "suspicious-alert-response-plan", next: "unfamiliar-charge-checklist" },
  "credit-card-rates-fees-box": { guide: "card-comparison-workbook", next: "card-application-denied-next-steps" },
  "card-application-denied-next-steps": { guide: "card-comparison-workbook" },
  "flat-rate-vs-category-rewards": { guide: "rewards-value-plan", next: "rewards-before-closing-card" },
  "rewards-before-closing-card": { guide: "rewards-value-plan" },
  "why-credit-scores-differ": { guide: "credit-report-review-routine", next: "late-payment-on-credit-report" },
  "late-payment-on-credit-report": { guide: "credit-report-review-routine" },
  "autopay-payment-did-not-post": { guide: "monthly-card-payment-routine", next: "interest-after-grace-period" },
  "interest-after-grace-period": { guide: "monthly-card-payment-routine" },
  "which-card-to-pay-first": { guide: "multi-card-payoff-calendar", next: "balance-transfer-payoff-check" },
  "balance-transfer-payoff-check": { guide: "balance-transfer-cost-checklist" },
  "fake-card-issuer-call": { guide: "suspicious-alert-response-plan", next: "lost-card-first-steps" },
  "lost-card-first-steps": { guide: "suspicious-alert-response-plan" },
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
    title: "Understand grace periods",
    href: articlePath("purchase-grace-period"),
    description:
      "Read how the purchase grace period works and what changes when you carry a balance.",
  },
  "security-disputes": {
    title: "Credit freeze vs. fraud alert",
    href: articlePath("credit-freeze-or-fraud-alert"),
    description:
      "Compare two ways to protect your credit file after a security concern.",
  },
};
export const primarySubtopic: Record<string, string> = {
  "card-comparison-workbook": "choosing-a-card",
  "rewards-value-plan": "rewards-after-costs",
  "credit-report-review-routine": "understanding-credit-reports",
  "monthly-card-payment-routine": "statements-and-payment-timing",
  "multi-card-payoff-calendar": "repayment-plans",
  "suspicious-alert-response-plan": "suspicious-charges",
  "credit-limit-increase-questions": "credit-limits",
  "rewards-redemption-value-changes": "redemption-value",
  "lower-limit-higher-utilization": "utilization-and-reporting",
  "refund-after-statement": "refunds-and-account-credits",
  "prepare-hardship-call": "payment-difficulties",
  "clicked-card-alert-link": "scams-and-impersonation",
  "credit-card-rates-fees-box": "choosing-a-card",
  "card-application-denied-next-steps": "applications-and-decisions",
  "flat-rate-vs-category-rewards": "earning-rules",
  "rewards-before-closing-card": "managing-rewards",
  "why-credit-scores-differ": "credit-scores-and-changes",
  "late-payment-on-credit-report": "correcting-report-problems",
  "autopay-payment-did-not-post": "autopay-and-payment-methods",
  "interest-after-grace-period": "interest-and-grace-periods",
  "which-card-to-pay-first": "payoff-strategies",
  "balance-transfer-payoff-check": "balance-transfers",
  "fake-card-issuer-call": "scams-and-impersonation",
  "lost-card-first-steps": "protecting-accounts",
  "college-credit-card-agreements-2026": "choosing-a-card",
  "cfpb-card-trends-update-2026": "applications-and-decisions",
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
    kind: a.news ? "News" : isBlogPost(a.slug) ? "Blog post" : "Guide",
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
  const blogNavigation = navigation.filter((t) => t.articles.some((a) => a.kind === "Blog post"));
  const aliases: Record<string, string> = {};
  const key = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
  const add = (label: string, url: string) => {
    aliases[key(label)] = url;
  };
  for (const a of articleLinks) add(a.title, a.href);
  for (const t of blogNavigation) {
    add(t.title, t.href);
    for (const g of t.groups.filter((group) => group.articles.some((a) => a.kind === "Blog post" && a.topic === t.slug))) add(g.title, g.href);
  }
  for (const p of getProfiles()) {
    add(p.label, "/cards/" + p.slug + "/");
    add(p.name, "/cards/" + p.slug + "/");
  }
  for (const [label, url] of Object.entries({
    "First & secured cards": articlePath("find-your-card-fit"),
    "Credit limits & building credit": "/topics/credit-cards/credit-limits/",
    "Suspicious charges & card fraud":
      "/topics/security-disputes/suspicious-charges/",
    "A credit freeze or a fraud alert?": articlePath("credit-freeze-or-fraud-alert"),
    "Repayment & getting help": articlePath("credit-card-repayment-plan"),
    "Something wrong on your credit report?":
      "/learn/credit-report-error-checklist/",
    "Disputes & reporting errors": articlePath("credit-report-error-checklist"),
    "Travel rewards or cash back?": "/compare/",
    "Fees versus real value": articlePath("rewards-after-costs"),
    "The interest-free window your next purchase may depend on":
      "/journal/purchase-grace-period/",
  }))
    add(label, url);
  const searchItems = [
    ...articleLinks.map((a) => ({
      title: a.title,
      description: a.description,
      href: a.href,
      kind: a.kind,
    })),
    ...blogNavigation.flatMap((t) => [
      {
        title: t.title,
        description: t.description,
        href: t.href,
        kind: "Topic",
      },
      ...t.groups.filter((group) => group.articles.some((a) => a.kind === "Blog post" && a.topic === t.slug)).map((g) => ({
        title: g.title,
        description: g.description,
        href: g.href,
        kind: t.title,
      })),
    ]),
    ...Object.values(toolMap).map((t) => ({ ...t, kind: t.href.startsWith("/learn/") ? "Guide" : "Tool" })),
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
// Phrases that link to the page that explains them best. The first match of each target is
// linked once per article (see components/contextual-text.tsx). Longer phrases win over shorter ones.
const linkTerms: [phrase: string, href: string][] = [
  ["payoff strategies", articlePath("debt-snowball-vs-avalanche")],
  ["debt snowball", articlePath("debt-snowball-vs-avalanche")],
  ["debt avalanche", articlePath("debt-snowball-vs-avalanche")],
  ["repayment plan", articlePath("credit-card-repayment-plan")],
  ["repayment-plan guide", articlePath("credit-card-repayment-plan")],
  ["payment-difficulties guide", articlePath("cant-pay-credit-card-minimum")],
  ["hardship program", articlePath("prepare-hardship-call")],
  ["balance transfer", articlePath("balance-transfer-cost-checklist")],
  ["promotional rate", articlePath("balance-transfer-payoff-check")],
  ["purchase grace period", articlePath("purchase-grace-period")],
  ["grace period", articlePath("purchase-grace-period")],
  ["trailing interest", articlePath("interest-after-grace-period")],
  ["residual interest", articlePath("interest-after-grace-period")],
  ["APR", subtopicPath("payments-costs", "interest-and-grace-periods")],
  ["cash advance", subtopicPath("payments-costs", "interest-and-grace-periods")],
  ["authorized user", articlePath("authorized-user-agreement")],
  ["statement balance", articlePath("statement-balance-vs-current-balance")],
  ["current balance", articlePath("statement-balance-vs-current-balance")],
  ["closing date", subtopicPath("payments-costs", "statements-and-payment-timing")],
  ["due date", articlePath("monthly-card-payment-routine")],
  ["autopay", articlePath("autopay-payment-did-not-post")],
  ["utilization", articlePath("utilization-after-paying")],
  ["credit limit", articlePath("credit-limit-increase-questions")],
  ["annual fee", articlePath("annual-fee-checklist")],
  ["rates and fees", articlePath("credit-card-rates-fees-box")],
  ["cardholder agreement", articlePath("credit-card-terms")],
  ["credit report", subtopicPath("credit-health", "understanding-credit-reports")],
  ["credit score", articlePath("why-credit-scores-differ")],
  ["late payment", articlePath("late-payment-on-credit-report")],
  ["hard inquiry", subtopicPath("credit-cards", "applications-and-decisions")],
  ["adverse action notice", articlePath("card-application-denied-next-steps")],
  ["identity theft", subtopicPath("security-disputes", "identity-theft-and-credit-files")],
  ["minimum payment", subtopicPath("debt-repayment", "minimum-payments")],
  ["credit freeze", articlePath("credit-freeze-or-fraud-alert")],
  ["fraud alert", articlePath("credit-freeze-or-fraud-alert")],
  ["phishing", articlePath("clicked-card-alert-link")],
  ["unfamiliar charge", articlePath("unfamiliar-charge-checklist")],
  ["billing error", subtopicPath("security-disputes", "disputes-and-recovery")],
  ["dispute", subtopicPath("security-disputes", "disputes-and-recovery")],
  ["refund", articlePath("refund-after-statement")],
  ["redemption value", articlePath("rewards-redemption-value-changes")],
  ["flat-rate", articlePath("flat-rate-vs-category-rewards")],
  ["bonus categories", articlePath("flat-rate-vs-category-rewards")],
  ["rewards", articlePath("rewards-after-costs")],
  ["cash back", "/cards/cash-back/"],
  ["travel rewards", "/cards/travel/"],
  ["secured card", "/cards/building-credit/"],
  ["business card", "/cards/business/"],
  ["glossary", "/glossary/"],
];
export const contextualLinks = linkTerms.map(([phrase, href]) => ({ phrase, href }));
