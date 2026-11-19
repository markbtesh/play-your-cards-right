export const topics = [
  {
    slug: "credit-cards", title: "Credit cards",
    description: "Choose a card type, understand the terms, and compare your options.",
    intro: "Start with the job you need a card to do. Compare account costs and repayment terms alongside the benefits you expect to use.",
    sections: [
      { title: "Choose your starting point", text: "A first account, everyday rewards, and business spending call for different questions. Use the category guides to identify the costs and restrictions to check." },
      { title: "Read beyond the headline", text: "Look at annual fees, interest terms, reward caps, and redemption requirements together. A benefit matters when it fits spending you already plan to make." },
    ],
    links: [
      { label: "How to choose a credit card", href: "/learn/find-your-card-fit/" },
      { label: "Browse card types", href: "/cards/" },
      { label: "Compare two categories", href: "/compare/" },
    ],
    source: "https://www.consumerfinance.gov/consumer-tools/credit-cards/",
  },
  {
    slug: "rewards", title: "Rewards",
    description: "Understand cash back, points, earning rules, and the cost of benefits.",
    intro: "Evaluate rewards using the value you can actually redeem, the spending required to earn them, and the account costs.",
    sections: [
      { title: "Follow the redemption rules", text: "Check eligible purchases, category caps, activation requirements, and redemption minimums. Points can have different values depending on how you use them." },
      { title: "Compare ongoing value", text: "Subtract the fees you would pay from the benefits you expect to use. Interest and additional spending can outweigh the value of rewards." },
    ],
    links: [
      { label: "Cash back explained", href: "/cards/cash-back/" },
      { label: "Annual fee checklist", href: "/learn/annual-fee-checklist/" },
      { label: "Compare reward approaches", href: "/compare/" },
    ],
    source: "https://files.consumerfinance.gov/f/documents/cfpb_credit-card-rewards_issue-spotlight_2024-05.pdf",
  },
  {
    slug: "credit-health", title: "Credit health",
    description: "Get familiar with credit reports, account history, and the information lenders see.",
    intro: "Your credit report records account information. A credit score uses information from a report to estimate credit risk. Reviewing the underlying report is a useful starting point.",
    sections: [
      { title: "Review the accounts on your report", text: "Check that the accounts belong to you and that balances and payment information look correct. Keep records of information you believe is wrong when contacting the reporting company or the business that supplied it." },
      { title: "Build a manageable account routine", text: "Track payment due dates, review statements, and choose an account whose costs fit your budget. A starter or secured card still needs careful attention to fees, deposits, and repayment terms." },
    ],
    links: [
      { label: "Starter and secured card types", href: "/cards/building-credit/" },
      { label: "Credit card terms explained", href: "/learn/credit-card-terms/" },
      { label: "Credit freezes and fraud alerts", href: "/topics/security-disputes/" },
    ],
    source: "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/",
  },
  {
    slug: "payments-costs", title: "Payments & costs",
    description: "Make sense of billing cycles, grace periods, interest, and annual fees.",
    intro: "Your statement connects your balance, minimum payment, and due date. Read those details alongside the interest terms in your account agreement.",
    sections: [
      { title: "Understand your grace period", text: "If your account has a purchase grace period and you are not carrying a balance, paying the balance in full by the due date can avoid interest on new purchases. Losing that grace period can cause new purchases to accrue interest from their transaction dates." },
      { title: "Check different balance types", text: "Purchase, balance-transfer, and cash-advance balances may have different rates and rules. Cash advances generally begin accruing interest immediately. Check the agreement before assuming a promotion applies to every transaction." },
    ],
    links: [
      { label: "Interest and account terminology", href: "/learn/credit-card-terms/" },
      { label: "Decide whether an annual fee fits", href: "/learn/annual-fee-checklist/" },
      { label: "Compare category costs", href: "/compare/" },
    ],
    source: "https://www.consumerfinance.gov/ask-cfpb/what-is-a-grace-period-for-a-credit-card-en-47/",
  },
  {
    slug: "security-disputes", title: "Security & disputes",
    description: "Understand identity protection and find the right starting point for account problems.",
    intro: "Identify whether the problem concerns an existing account, a purchase, or a new account opened in your name. That distinction helps you choose the appropriate official guidance.",
    sections: [
      { title: "Credit freezes and fraud alerts", text: "A credit freeze limits access to your report and can help prevent new-account identity theft. It is free to place or lift. An initial fraud alert asks businesses to verify your identity before opening new credit and lasts one year." },
      { title: "Choose the appropriate next step", text: "For a suspicious charge, contact the issuer using a trusted number or its official app. For an unfamiliar account on your report, use official identity-theft recovery guidance and review the reporting process. Keep copies of statements and communications." },
    ],
    links: [
      { label: "Understand credit reports", href: "/topics/credit-health/" },
      { label: "Read your account terms", href: "/learn/credit-card-terms/" },
      { label: "How our guides are researched", href: "/methodology/" },
    ],
    source: "https://consumer.ftc.gov/articles/credit-freezes-and-fraud-alerts",
  },
];
