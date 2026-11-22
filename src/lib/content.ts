import blogs from "./blogs.json" with { type: "json" };
import { debtGuides } from "./debt-guides.ts";
import { fieldNotes } from "./field-notes.ts";
export type CardProfile = {
  slug: string;
  name: string;
  label: string;
  eyebrow: string;
  tone: "navy" | "gold" | "sage" | "cream" | "ink";
  description: string;
  idealFor: string;
  rewardStyle: string;
  fee: string;
  watchFor: string;
  questions: string[];
};

const profiles: CardProfile[] = [
  {
    slug: "travel",
    name: "The Explorer",
    label: "Travel rewards",
    eyebrow: "POINTS & MILES",
    tone: "navy",
    description:
      "Compare points, miles, redemption options, and travel benefits.",
    idealFor:
      "People who want flexible travel rewards and enjoy planning redemptions.",
    rewardStyle: "Points or miles, with redemption rules that vary by issuer.",
    fee: "Compare annual fees with benefits you will actually use.",
    watchFor:
      "Redemption restrictions, transfer rules, and foreign transaction fees.",
    questions: [
      "Where would you realistically redeem your rewards?",
      "Are your preferred airlines or hotels included?",
      "Do the benefits fit trips you already plan to take?",
    ],
  },
  {
    slug: "cash-back",
    name: "The Everyday",
    label: "Cash back",
    eyebrow: "CASH REWARDS",
    tone: "sage",
    description: "Compare cash rewards, spending categories, and earning caps.",
    idealFor: "People who prefer straightforward rewards on regular purchases.",
    rewardStyle: "Cash rewards, sometimes with spending categories or caps.",
    fee: "Check annual fees and compare net rewards after costs.",
    watchFor: "Category exclusions, reward caps, and redemption minimums.",
    questions: [
      "Do the reward categories match your existing spending?",
      "Are there caps or activation requirements?",
      "How and when can you redeem cash rewards?",
    ],
  },
  {
    slug: "premium",
    name: "The Reserve",
    label: "Premium perks",
    eyebrow: "FEES & BENEFITS",
    tone: "gold",
    description: "Check annual fees, travel benefits, and credit restrictions.",
    idealFor:
      "Frequent travelers who can use the included benefits consistently.",
    rewardStyle: "Rewards combined with travel or lifestyle benefits.",
    fee: "Often a substantial annual fee; inspect the actual issuer terms.",
    watchFor:
      "Enrollment requirements, expiring credits, and access restrictions.",
    questions: [
      "Which benefits would you use without changing your habits?",
      "Are credits easy to redeem or spread across many restrictions?",
      "Does the ongoing value justify the cost after year one?",
    ],
  },
  {
    slug: "building-credit",
    name: "The Beginning",
    label: "Building credit",
    eyebrow: "STARTER & SECURED CARDS",
    tone: "cream",
    description: "Review deposits, account fees, and credit reporting.",
    idealFor: "People exploring starter or secured card options.",
    rewardStyle: "Focus on manageable costs and clear account terms first.",
    fee: "Check deposits, annual fees, and other account charges.",
    watchFor:
      "Credit reporting practices, repayment terms, and deposit-return rules.",
    questions: [
      "Does the issuer report account activity to credit bureaus?",
      "What fees or deposits are required?",
      "Is there a clear path to a different product later?",
    ],
  },
  {
    slug: "business",
    name: "The Enterprise",
    label: "Business",
    eyebrow: "BUSINESS EXPENSES",
    tone: "ink",
    description: "Compare employee cards, expense controls, and payment terms.",
    idealFor:
      "Business owners comparing expense controls and account features.",
    rewardStyle: "Rewards may emphasize business spending categories.",
    fee: "Review annual fees, employee-card costs, and payment terms.",
    watchFor:
      "Personal guarantees, spending controls, and eligibility requirements.",
    questions: [
      "Which expenses can you realistically consolidate?",
      "What controls do employee cards provide?",
      "What obligations would you personally take on?",
    ],
  },
];

export type Article = {
  slug: string;
  title: string;
  description: string;
  category: string;
  art: "compass" | "balance" | "steps";
  minutes: number;
  sections: { heading: string; body: string }[];
  relatedProfile: string;
  topic?: string;
  image?: string;
  coverImage?: string;
  takeaway?: string;
  source?: string;
  sources?: { title: string; url: string }[];
  sourceChecked?: string;
  wordCount?: number;
};

const articles: Article[] = [
  {
    slug: "find-your-card-fit",
    topic: "credit-cards",
    title: "How to choose a credit card",
    description:
      "What to check: spending categories, fees, interest, and rewards.",
    category: "THE STARTING POINT",
    art: "compass",
    minutes: 3,
    relatedProfile: "travel",
    sections: [
      {
        heading: "Start with the job you need it to do",
        body: "Write down one priority before browsing: simpler everyday rewards, a travel goal, or understanding your first account. A clear purpose makes it easier to ignore features that sound exciting but add little to your life.",
      },
      {
        heading: "Make a shortlist around your real habits",
        body: "Look at your existing spending and how much time you want to spend managing rewards. Treat benefits that require new purchases differently from benefits that replace an expense you already have. Our card-type explorer is a starting framework, not a product recommendation.",
      },
      {
        heading: "Read the costs before the benefits",
        body: "Review the issuer’s current fees and interest terms. A cardholder agreement describes the account terms; a promotional page does not tell the whole story. If borrowing is part of your plan, compare its cost before considering rewards.",
      },
      {
        heading: "Keep the decision small",
        body: "Compare two or three options using the same questions. Record what you know, what you still need to verify, and why each feature matters to you. The best shortlist is one you can explain without repeating an advertisement.",
      },
    ],
  },
  {
    slug: "annual-fee-checklist",
    topic: "rewards",
    title: "Is that annual fee really worth it?",
    description:
      "Separate benefits you will use from benefits that just look good on paper.",
    category: "SMARTER DECISIONS",
    art: "balance",
    minutes: 3,
    relatedProfile: "premium",
    sections: [
      {
        heading: "Build your own value list",
        body: "List each benefit and mark it as useful, uncertain, or irrelevant. Give uncertain benefits no value in your first comparison. This deliberately conservative approach helps keep an attractive headline from deciding for you.",
      },
      {
        heading: "Read the conditions",
        body: "Look for enrollment steps, eligible merchants, expiration dates, and how often a benefit renews. A credit that is inconvenient to redeem may be less useful to you than a smaller, simpler benefit.",
      },
      {
        heading: "Compare the ongoing experience",
        body: "Make one comparison for the first year and another without introductory incentives. Use current issuer documents to confirm annual fees and other charges. Revisit your reasoning when your spending or travel plans change.",
      },
    ],
  },
  {
    slug: "credit-card-terms",
    topic: "payments-costs",
    title: "Credit card terms explained",
    description:
      "APR, grace periods, balance transfers, and cardholder agreements.",
    category: "CREDIT, EXPLAINED",
    art: "steps",
    minutes: 3,
    relatedProfile: "building-credit",
    sections: [
      {
        heading: "APR",
        body: "The annual percentage rate describes an annualized borrowing rate. Read which APR applies to each transaction type and whether a promotional rate has an end date.",
      },
      {
        heading: "Grace period",
        body: "Some cards allow a period between the billing cycle’s end and payment due date when eligible purchases may avoid interest if the balance is paid in full. Check the agreement: a grace period is not guaranteed for every card or transaction.",
      },
      {
        heading: "Balance transfer",
        body: "A balance transfer moves an existing card balance to another account. Check transfer fees and how long any promotional rate lasts, alongside the rate that follows it.",
      },
      {
        heading: "Cardholder agreement",
        body: "This is the document to consult for account terms, fees, and interest rates. Keep a copy or a link to your issuer’s current agreement so you can check details beyond the marketing page.",
      },
    ],
  },
];

// Local content is the source of truth today. A CMS can replace these functions later.
export function getProfiles() {
  return profiles;
}
export function getProfile(slug: string) {
  return profiles.find((profile) => profile.slug === slug);
}
const articleCovers: Record<string, string> = {
  "debt-repayment": "/images/statements-desk.webp",
  "credit-health": "/images/credit-report-review.webp",
  "payments-costs": "/images/statements-desk.webp",
  "security-disputes": "/images/security-desk.webp",
  rewards: "/redesign/card-hand-wide.webp",
  "credit-cards": "/images/card-desk.webp",
};
const storyCovers: Record<string, string> = {
  "bank-text-verification": "/redesign/security-desk.webp",
  "authorized-user-agreement": "/redesign/card-hand.webp",
  "keep-or-close-a-card": "/images/card-desk.webp",
  "unfamiliar-charge-checklist": "/images/security-desk.webp",
  "credit-freeze-or-fraud-alert": "/redesign/security-desk.webp",
};
const localArticles = [
  ...articles,
  ...fieldNotes,
  ...(blogs as Article[]),
  ...debtGuides,
].map((a) => ({
  ...a,
  coverImage:
    a.coverImage ||
    storyCovers[a.slug] ||
    articleCovers[a.topic || "credit-cards"],
}));
export function getArticles() {
  return localArticles;
}
export function getArticle(slug: string) {
  return getArticles().find((article) => article.slug === slug);
}
export function filterProfiles(items: CardProfile[], query: string) {
  const normalized = query.trim().toLowerCase();
  return items.filter((item) =>
    `${item.name} ${item.label} ${item.description}`
      .toLowerCase()
      .includes(normalized),
  );
}
export const sourceLink =
  "https://www.consumerfinance.gov/consumer-tools/credit-cards/answers/key-terms/";

export { topics } from "./topics.ts";
