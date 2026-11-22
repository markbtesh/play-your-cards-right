const baseTopics = [
  {
    slug: "credit-cards",
    title: "Credit cards",
    description:
      "Choose a card type, understand the terms, and compare your options.",
    intro:
      "Start with the job you need a card to do. Compare account costs and repayment terms alongside the benefits you expect to use.",
    sections: [
      {
        title: "Choose your starting point",
        text: "A first account, everyday rewards, and business spending call for different questions. Use the category guides to identify the costs and restrictions to check.",
      },
      {
        title: "Read beyond the headline",
        text: "Look at annual fees, interest terms, reward caps, and redemption requirements together. A benefit matters when it fits spending you already plan to make.",
      },
    ],
    links: [
      {
        label: "How to choose a credit card",
        href: "/learn/find-your-card-fit/",
      },
      { label: "Browse card types", href: "/cards/" },
      { label: "Compare two categories", href: "/compare/" },
    ],
    source: "https://www.consumerfinance.gov/consumer-tools/credit-cards/",
  },
  {
    slug: "rewards",
    title: "Rewards",
    description:
      "Understand cash back, points, earning rules, and the cost of benefits.",
    intro:
      "Evaluate rewards using the value you can actually redeem, the spending required to earn them, and the account costs.",
    sections: [
      {
        title: "Follow the redemption rules",
        text: "Check eligible purchases, category caps, activation requirements, and redemption minimums. Points can have different values depending on how you use them.",
      },
      {
        title: "Compare ongoing value",
        text: "Subtract the fees you would pay from the benefits you expect to use. Interest and additional spending can outweigh the value of rewards.",
      },
    ],
    links: [
      { label: "Cash back explained", href: "/cards/cash-back/" },
      { label: "Annual fee checklist", href: "/learn/annual-fee-checklist/" },
      { label: "Compare reward approaches", href: "/compare/" },
    ],
    source:
      "https://files.consumerfinance.gov/f/documents/cfpb_credit-card-rewards_issue-spotlight_2024-05.pdf",
  },
  {
    slug: "credit-health",
    title: "Credit health",
    description:
      "Get familiar with credit reports, account history, and the information lenders see.",
    intro:
      "Your credit report records account information. A credit score uses information from a report to estimate credit risk. Reviewing the underlying report is a useful starting point.",
    sections: [
      {
        title: "Review the accounts on your report",
        text: "Check that the accounts belong to you and that balances and payment information look correct. Keep records of information you believe is wrong when contacting the reporting company or the business that supplied it.",
      },
      {
        title: "Build a manageable account routine",
        text: "Track payment due dates, review statements, and choose an account whose costs fit your budget. A starter or secured card still needs careful attention to fees, deposits, and repayment terms.",
      },
    ],
    links: [
      {
        label: "Starter and secured card types",
        href: "/cards/building-credit/",
      },
      {
        label: "Credit card terms explained",
        href: "/learn/credit-card-terms/",
      },
      {
        label: "Credit freezes and fraud alerts",
        href: "/topics/security-disputes/",
      },
    ],
    source:
      "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/",
  },
  {
    slug: "payments-costs",
    title: "Payments & costs",
    description:
      "Make sense of billing cycles, grace periods, interest, and annual fees.",
    intro:
      "Your statement connects your balance, minimum payment, and due date. Read those details alongside the interest terms in your account agreement.",
    sections: [
      {
        title: "Understand your grace period",
        text: "If your account has a purchase grace period and you are not carrying a balance, paying the balance in full by the due date can avoid interest on new purchases. Losing that grace period can cause new purchases to accrue interest from their transaction dates.",
      },
      {
        title: "Check different balance types",
        text: "Purchase, balance-transfer, and cash-advance balances may have different rates and rules. Cash advances generally begin accruing interest immediately. Check the agreement before assuming a promotion applies to every transaction.",
      },
    ],
    links: [
      {
        label: "Interest and account terminology",
        href: "/learn/credit-card-terms/",
      },
      {
        label: "Decide whether an annual fee fits",
        href: "/learn/annual-fee-checklist/",
      },
      { label: "Compare category costs", href: "/compare/" },
    ],
    source:
      "https://www.consumerfinance.gov/ask-cfpb/what-is-a-grace-period-for-a-credit-card-en-47/",
  },
  {
    slug: "debt-repayment",
    title: "Debt & repayment",
    description:
      "Build a repayment plan, compare payoff methods and understand options when payments are difficult.",
    intro:
      "Start with what you owe and what you can realistically pay. Explore repayment plans, minimum payments, balance transfers and the questions to ask when you need help.",
    sections: [
      {
        title: "A plan starts with your whole budget",
        text: "List balances, rates, minimums and due dates before choosing a repayment approach. Check that the payment fits alongside essential expenses. If you cannot cover the minimums, prepare a conversation with the issuer about assistance.",
      },
      {
        title: "Compare the complete cost",
        text: "A lower rate or smaller monthly payment does not tell the whole story. Include fees, promotional deadlines and the length of repayment when comparing approaches.",
      },
    ],
    links: [
      {
        label: "Build a repayment plan",
        href: "/learn/credit-card-repayment-plan/",
      },
      {
        label: "Compare payoff strategies",
        href: "/learn/debt-snowball-vs-avalanche/",
      },
      { label: "Try the repayment calculator", href: "/tools/#repayment" },
    ],
    source:
      "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  },
  {
    slug: "security-disputes",
    title: "Security & fraud",
    description:
      "Understand identity protection and find the right starting point for account problems.",
    intro:
      "Identify whether the problem concerns an existing account, a purchase, or a new account opened in your name. That distinction helps you choose the appropriate official guidance.",
    sections: [
      {
        title: "Credit freezes and fraud alerts",
        text: "A credit freeze limits access to your report and can help prevent new-account identity theft. It is free to place or lift. An initial fraud alert asks businesses to verify your identity before opening new credit and lasts one year.",
      },
      {
        title: "Choose the appropriate next step",
        text: "For a suspicious charge, contact the issuer using a trusted number or its official app. For an unfamiliar account on your report, use official identity-theft recovery guidance and review the reporting process. Keep copies of statements and communications.",
      },
    ],
    links: [
      { label: "Understand credit reports", href: "/topics/credit-health/" },
      { label: "Read your account terms", href: "/learn/credit-card-terms/" },
      { label: "How our guides are researched", href: "/methodology/" },
    ],
    source: "https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts",
  },
];

export type Subtopic = {
  slug: string;
  title: string;
  description: string;
  href: string;
  action: string;
};
const taxonomy: Record<
  string,
  {
    headline: string;
    art: "compass" | "balance" | "steps";
    subtopics: Subtopic[];
  }
> = {
  "credit-cards": {
    headline: "Get the fundamentals right.",
    art: "compass",
    subtopics: [
      {
        slug: "choosing",
        title: "Choosing a card",
        description:
          "Start with how you plan to use the account, then compare costs and repayment terms.",
        href: "/learn/find-your-card-fit/",
        action: "Read the choosing guide",
      },
      {
        slug: "first-card",
        title: "First & secured cards",
        description:
          "Check the deposit, fees and whether account activity is reported. A security deposit does not replace your monthly payments.",
        href: "/cards/building-credit/",
        action: "Explore starter card types",
      },
      {
        slug: "authorized-users",
        title: "Authorized users",
        description:
          "An added user can spend on an account. Before sharing access, ask about responsibility for charges, reporting and removal.",
        href: "/topics/credit-health/#reporting",
        action: "Understand reporting",
      },
      {
        slug: "keep-or-close",
        title: "Keep, change or close",
        description:
          "Weigh the annual cost and usefulness of an account. Consider how losing its limit would change your overall utilization.",
        href: "/learn/keep-or-close-a-card/",
        action: "Read the keep-or-close guide",
      },
    ],
  },
  "credit-health": {
    headline: "Understand what shapes your credit.",
    art: "steps",
    subtopics: [
      {
        slug: "utilization",
        title: "Balances & utilization",
        description:
          "Compare reported revolving balances with available limits. Review individual accounts as well as the overall picture.",
        href: "/topics/payments-costs/#statements",
        action: "Understand your statement",
      },
      {
        slug: "reporting",
        title: "Credit reports & reporting",
        description:
          "Check account ownership, balances and payment history. Reporting dates can differ from the date you made a payment.",
        href: "/learn/credit-report-error-checklist/",
        action: "Work through a reporting error",
      },
      {
        slug: "score-changes",
        title: "Understanding score changes",
        description:
          "Compare the report, scoring model and date before interpreting a change. A score alone cannot identify the cause.",
        href: "/topics/credit-health/#reporting",
        action: "Start with your report",
      },
      {
        slug: "limits",
        title: "Credit limits & building credit",
        description:
          "Before requesting more credit, ask whether a credit check is involved and consider whether the account remains manageable.",
        href: "/cards/building-credit/",
        action: "Explore building credit",
      },
    ],
  },
  "payments-costs": {
    headline: "Know where your money goes.",
    art: "balance",
    subtopics: [
      {
        slug: "statements",
        title: "Statements & payment dates",
        description:
          "Your statement is a snapshot at the end of a billing cycle. Your current balance can change as later transactions post.",
        href: "/learn/credit-card-terms/",
        action: "Read the account terms guide",
      },
      {
        slug: "interest",
        title: "Interest & grace periods",
        description:
          "Understand when interest starts and which balances have different rates. Purchase grace periods do not apply to every transaction.",
        href: "/learn/purchase-grace-period/",
        action: "Read the grace-period guide",
      },
      {
        slug: "fees",
        title: "Annual fees & account costs",
        description:
          "Compare costs with benefits you would actually use. Include conditions and expiration dates in your assessment.",
        href: "/learn/annual-fee-checklist/",
        action: "Use the annual-fee checklist",
      },
      {
        slug: "repayment",
        title: "Repayment & getting help",
        description:
          "List balances, rates and due dates before comparing repayment approaches. If payments become difficult, contact the issuer about available assistance.",
        href: "/topics/payments-costs/#statements",
        action: "Review the payment basics",
      },
    ],
  },
  rewards: {
    headline: "Make the value work for you.",
    art: "compass",
    subtopics: [
      {
        slug: "cash-back",
        title: "Cash back essentials",
        description:
          "Check the eligible spending, earning rate, caps and redemption rules. Calculate rewards using spending you already plan to make.",
        href: "/cards/cash-back/",
        action: "Explore cash back",
      },
      {
        slug: "points",
        title: "Points & redemption",
        description:
          "Points do not have one universal cash value. Compare the amount needed with what you can actually redeem.",
        href: "/compare/",
        action: "Compare reward approaches",
      },
      {
        slug: "net-value",
        title: "Fees versus real value",
        description:
          "Separate benefits you already use from benefits requiring extra purchases. Reassess ongoing value without introductory incentives.",
        href: "/learn/annual-fee-checklist/",
        action: "Work out what a fee buys",
      },
      {
        slug: "reward-rules",
        title: "Caps, conditions & expiration",
        description:
          "Look for activation steps, eligible transactions, redemption minimums and expiry terms before relying on an earning rate.",
        href: "/learn/find-your-card-fit/",
        action: "Build your decision checklist",
      },
    ],
  },
  "security-disputes": {
    headline: "Protect your cards. Know your next step.",
    art: "steps",
    subtopics: [
      {
        slug: "suspicious-charges",
        title: "Suspicious charges & card fraud",
        description:
          "Use the official app or a trusted number to contact your issuer about an unfamiliar charge. Keep a record of what you find and report.",
        href: "/topics/payments-costs/#statements",
        action: "Review your statement",
      },
      {
        slug: "prevention",
        title: "Everyday security",
        description:
          "Review transactions and account alerts. Reach the issuer through a trusted channel instead of a link or number in an unexpected message.",
        href: "/topics/security-disputes/#suspicious-charges",
        action: "Check a suspicious charge",
      },
      {
        slug: "identity",
        title: "Credit freezes & identity theft",
        description:
          "A credit-file freeze helps restrict access for new-account applications. It is different from locking an existing payment card.",
        href: "/learn/credit-freeze-or-fraud-alert/",
        action: "Compare freezes and fraud alerts",
      },
      {
        slug: "report-errors",
        title: "Disputes & reporting errors",
        description:
          "An incorrect charge and an error on a credit report use different processes. Identify which record is wrong and keep supporting documents.",
        href: "/topics/credit-health/#reporting",
        action: "Review your credit report",
      },
    ],
  },
};
const expandedSubtopics = {
  "credit-cards": [
    {
      slug: "choosing-a-card",
      title: "Choosing a card",
      description:
        "First cards, secured cards, eligibility and application preparation",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "sharing-an-account",
      title: "Sharing an account",
      description: "Authorized users, household rules and removal",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "managing-an-existing-card",
      title: "Managing an existing card",
      description: "Keep, close or change; inactivity and recurring payments",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "credit-limits",
      title: "Credit limits",
      description:
        "Requests, reductions, spending controls and available credit",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "applications-and-decisions",
      title: "Applications and decisions",
      description:
        "Prequalification, applications, denial notices and next steps",
      href: "/learn/",
      action: "Explore guides",
    },
  ],
  "credit-health": [
    {
      slug: "understanding-credit-reports",
      title: "Understanding credit reports",
      description: "Accounts, balances, update dates and reading a report",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "utilization-and-reporting",
      title: "Utilization and reporting",
      description:
        "Individual and combined utilization; payment versus reporting timing",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "credit-scores-and-changes",
      title: "Credit scores and changes",
      description: "Score factors, different scores and investigating changes",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "building-a-credit-history",
      title: "Building a credit history",
      description:
        "Thin files, responsible account routines and authorized-user reporting",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "correcting-report-problems",
      title: "Correcting report problems",
      description: "Errors, documentation, disputes and identity-theft records",
      href: "/learn/",
      action: "Explore guides",
    },
  ],
  "payments-costs": [
    {
      slug: "statements-and-payment-timing",
      title: "Statements and payment timing",
      description:
        "Statement versus current balance, closing dates, deadlines and autopay",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "interest-and-grace-periods",
      title: "Interest and grace periods",
      description:
        "Purchase interest, daily calculations and restoring a grace period",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "fees-and-account-terms",
      title: "Fees and account terms",
      description: "Annual, late, transfer and cash-advance costs",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "autopay-and-payment-methods",
      title: "Autopay and payment methods",
      description:
        "Scheduled payments, manual payments and checking what remains due",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "refunds-and-account-credits",
      title: "Refunds and account credits",
      description:
        "Posted credits, changing balances and checking payment obligations",
      href: "/learn/",
      action: "Explore guides",
    },
  ],
  rewards: [
    {
      slug: "earning-rules",
      title: "Earning rules",
      description:
        "Eligible purchases, spending categories, caps and exclusions",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "redemption-value",
      title: "Redemption value",
      description: "Cash back, statement credits, points and value per point",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "rewards-after-costs",
      title: "Rewards after costs",
      description:
        "Annual fees, interest, realistic benefits and break-even calculations",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "managing-rewards",
      title: "Managing rewards",
      description: "Tracking balances, redemption records and unused benefits",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "reward-problems",
      title: "Reward problems",
      description:
        "Missing earnings, failed redemptions, expiration and account closure",
      href: "/learn/",
      action: "Explore guides",
    },
  ],
  "security-disputes": [
    {
      slug: "suspicious-charges",
      title: "Suspicious charges",
      description:
        "Unfamiliar merchants, recurring charges, billing errors and unauthorized use",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "scams-and-impersonation",
      title: "Scams and impersonation",
      description:
        "Fake bank alerts, phishing, phone scams and verification codes",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "protecting-accounts",
      title: "Protecting accounts",
      description: "Account alerts, passwords, authentication and lost cards",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "identity-theft-and-credit-files",
      title: "Identity theft and credit files",
      description:
        "Credit freezes, fraud alerts, unfamiliar accounts and recovery",
      href: "/learn/",
      action: "Explore guides",
    },
    {
      slug: "disputes-and-recovery",
      title: "Disputes and recovery",
      description: "Evidence, formal notices, follow-up and escalation",
      href: "/learn/",
      action: "Explore guides",
    },
  ],
  "debt-repayment": [
    {
      slug: "repayment-plans",
      title: "Repayment plans",
      description:
        "Balances, rates, payment budgets and a workable monthly routine",
      href: "/learn/",
      action: "Read the guides",
    },
    {
      slug: "payoff-strategies",
      title: "Payoff strategies",
      description:
        "Debt snowball, debt avalanche and choosing which balance goes first",
      href: "/learn/",
      action: "Read the guides",
    },
    {
      slug: "minimum-payments",
      title: "Minimum payments",
      description:
        "Required payments, interest and statement repayment estimates",
      href: "/learn/",
      action: "Read the guides",
    },
    {
      slug: "balance-transfers",
      title: "Balance transfers",
      description:
        "Transfer fees, promotional deadlines and comparing the complete cost",
      href: "/learn/",
      action: "Read the guides",
    },
    {
      slug: "payment-difficulties",
      title: "Payment difficulties",
      description:
        "Preparing an issuer conversation, assistance terms and credit counseling",
      href: "/learn/",
      action: "Read the guides",
    },
  ],
};
export const topics = baseTopics.map((topic) => ({
  ...topic,
  ...(taxonomy[topic.slug] || {
    headline: "Find a manageable next step.",
    art: "steps" as const,
  }),
  subtopics: expandedSubtopics[
    topic.slug as keyof typeof expandedSubtopics
  ].map((sub) => ({ ...sub, href: `/topics/${topic.slug}/${sub.slug}/` })),
}));
