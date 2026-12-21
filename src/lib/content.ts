import blogs from "./blogs.json" with { type: "json" };
import { debtGuides } from "./debt-guides.ts";
import { fieldNotes } from "./field-notes.ts";
import { newGuides, newBlogPosts } from "./expanded-content.ts";
import { getByline, type Person } from "./authors.ts";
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
  author?: string;
  byline?: { author: Person };
  publishedAt?: string;
  updatedAt?: string;
  news?: boolean;
};

export type NewsPost = Article & {
  news: true;
  publishedAt: string;
  relatedGuide: string;
  sourceContext: { label: string; value: string };
};

const newsPosts: NewsPost[] = [
  {
    slug: "college-credit-card-agreements-2026",
    title: "CFPB publishes its 2026 report on college credit card agreements",
    description: "The new report gives students and alumni a way to inspect school-affiliated card arrangements.",
    category: "CREDIT CARDS",
    topic: "credit-cards",
    art: "steps",
    minutes: 2,
    relatedProfile: "building-credit",
    image: "/redesign/card-hand-wide.webp",
    news: true,
    publishedAt: "2026-11-19",
    relatedGuide: "credit-card-terms",
    sourceContext: { label: "Record type", value: "Annual report" },
    sourceChecked: "2026-12-07",
    sources: [{ title: "CFPB 2026 college card agreements report", url: "https://www.consumerfinance.gov/data-research/research-reports/2026-college-credit-card-agreements/" }],
    sections: [
      { heading: "What was published", body: "On November 19, 2026, the CFPB published its annual report on college credit card agreements. The report covers arrangements between card issuers and colleges or affiliated organizations, including groups such as alumni associations. It is a source for understanding how school-affiliated card programs are structured; it is not a recommendation for any particular account.\nCollege card agreements are contracts in which a school, or an organization connected to it, works with a card issuer to offer cards to students, alumni and others linked to the school. They can involve payments from the issuer to the school or organization, and they often let the issuer use the school's name or logo on the card or in its marketing. The annual report draws on the agreements that card issuers submit to the CFPB." },
      { heading: "Why a reader might check it", body: "A school name on a card does not replace the need to inspect the account's APR, fees, rewards conditions and agreement. Students and alumni comparing a school-affiliated offer can use the CFPB report to learn about the arrangement, then review the issuer's current terms for the card itself. The agreement that governs an individual account may differ from a summary of a marketing relationship.\nThe report can show you that a relationship exists and, in general terms, how it works. It cannot tell you whether a particular card suits you. A card with a school's logo is still an ordinary credit card account, with the same kinds of rates, fees and conditions as any other, and its terms can cost more or less than those of a card with no school connection.\nStudents opening a first account have extra reasons to read closely. Look at the APR, any annual fee, the late fee and whether the issuer reports payments to the credit bureaus. Our guide to [reading the terms on a card](/learn/credit-card-terms/) explains each of these, and the [building-credit profile](/cards/building-credit/) lists questions to ask about a first card." },
      { heading: "What to do next", body: "Read the CFPB report directly, identify the institution and issuer involved, and check the current card agreement before applying. Compare that offer with generic alternatives using the same cost and repayment criteria. If a term is unclear, ask the issuer for the agreement for your specific account or proposed offer.\nOne way to keep that comparison fair is the [card comparison workbook](/learn/card-comparison-workbook/), which uses the same rows for every card. Fill in each card's column from its [rates and fees box](/journal/credit-card-rates-fees-box/) rather than from marketing material, and leave a blank for anything you still need to confirm.\nIf you already have a school-affiliated card, the report does not change your account. Your current agreement and any change-in-terms notices from your issuer still govern it, and you can review them the same way." },
    ],
  },
  {
    slug: "cfpb-card-trends-update-2026",
    title: "What the CFPB's November credit-card data update shows",
    description: "The dashboard has new figures, but its underlying card data trails the update date by several months.",
    category: "CREDIT CARDS",
    topic: "credit-cards",
    art: "balance",
    minutes: 2,
    relatedProfile: "cash-back",
    image: "/images/statements-desk.webp",
    news: true,
    publishedAt: "2026-12-07",
    relatedGuide: "card-comparison-workbook",
    sourceContext: { label: "Data represented", value: "April 2026 originations" },
    sourceChecked: "2026-12-07",
    sources: [{ title: "CFPB consumer credit trends dashboard", url: "https://www.consumerfinance.gov/data-research/consumer-credit-trends/credit-cards/" }],
    sections: [
      { heading: "The update and the lag", body: "The CFPB says its consumer credit trends dashboards were updated on November 9, 2026. The credit-card page shows an April 2026 origination snapshot, including 8.1 million cards originated and $45.5 billion in aggregate limits on new cards. These are historical market measures. The November update date does not mean the underlying origination figures describe November activity.\nSome delay is built into data of this kind. New accounts have to be opened, reported by lenders to the credit reporting company, and then processed and sampled before they can be measured. That is why the newest month on the chart sits well behind the date the page was refreshed.\nWhen you see a headline about card trends, check which period the data describes, not only when the story or the update was published. A report published this month may be describing activity from months earlier." },
      { heading: "What the dashboard measures", body: "The dashboard groups data on originations, inquiries and a credit-tightness index. It uses a nationally representative sample of credit records from one nationwide credit reporting company, with identifying details removed. The CFPB cautions that recent observations can be revised and that a change in its source's market share could affect comparisons. These are broad indicators, not predictions of whether one person will be approved for a card.\nEach measure answers a different question. Originations count new card accounts opened in a period. Aggregate limits add up the limits on those new cards, which describes the total amount of new credit made available, not the limit on any single account. Our guides explain [how limits work on an individual card](/topics/credit-cards/credit-limits/). Inquiries are a rough signal of applications, because lenders usually check a credit report when someone applies. The credit-tightness index is meant to show how easy or hard it is to get new credit over time, and the dashboard's methodology notes explain how it is built.\nAggregate figures mix many kinds of borrowers. A change in the totals could come from more people applying, from lenders approving more or fewer applications, or from a shift in who is applying. Our guides explain [how applications and credit decisions work](/topics/credit-cards/applications-and-decisions/) for a single applicant." },
      { heading: "How to use the information", body: "Use the dashboard for context about market activity, then return to the terms and eligibility information for any account you are considering. A rising or falling aggregate measure does not tell you the APR, fees or credit limit an issuer would offer you. The CFPB's data page is the place to check the figure, period and methodology behind any headline about card trends.\nYour own approval and terms depend on your credit history, income, existing debts and the issuer's criteria when you apply. A market total does not tell you how an issuer will weigh those factors for you. If you have been turned down recently, start with [what to check first after a denial](/journal/card-application-denied-next-steps/).\nTo compare actual offers, use the same rows for every card: APR, fees, rewards rules and repayment terms. The [card comparison workbook](/learn/card-comparison-workbook/) is built for that, and it keeps the focus on the terms you would actually live with." },
    ],
  },
];

// Section bodies may carry in-text links as [visible text](/path/). Strip them for counting.
export function plainText(body: string) {
  return body.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1");
}
const WORDS_PER_MINUTE = 230;
// Read time and byline are derived here, so the numbers typed into content files are ignored.
function withReadingData<T extends Article>(a: T): T {
  const wordCount = a.sections.reduce((n, s) => n + plainText(`${s.heading} ${s.body}`).split(/\s+/).filter(Boolean).length, 0);
  const byline = getByline(a.topic, Boolean(a.news));
  return { ...a, wordCount, minutes: Math.max(1, Math.round(wordCount / WORDS_PER_MINUTE)), byline, author: byline.author.name };
}

export function getNewsPosts() {
  return newsPosts.map((post) => withReadingData(withPhoto(post))).sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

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
        body: "Write down one priority before browsing: simpler everyday rewards, a travel goal, or understanding your first account. A clear purpose makes it easier to ignore features that sound exciting but add little to your life.\nThe priority shapes the questions you ask. If your goal is a first account, the questions are about deposits, fees and whether the issuer reports your payments to the credit bureaus. If your goal is simpler rewards, the question is whether a card pays well on purchases you already make. If you sometimes carry a balance from month to month, the interest rate will usually matter more than any reward.\nWrite the priority at the top of a page and keep it there while you compare. When a feature catches your eye, ask whether it serves that priority. If it does not, it can still break a tie, but it should not be the reason you choose. If your priority is a first account, the [building-credit profile](/cards/building-credit/) lists the deposit, fee and reporting questions to ask.",
      },
      {
        heading: "Make a shortlist around your real habits",
        body: "Look at your existing spending and how much time you want to spend managing rewards. Treat benefits that require new purchases differently from benefits that replace an expense you already have. Our card-type explorer is a starting framework, not a product recommendation.\nPull two or three recent statements and sort the spending into rough groups, such as groceries, fuel, dining, travel, bills and everything else. You do not need exact figures. You need to know where most of the money goes. A card that pays extra in a category you rarely use will earn less for you than its headline suggests. If your spending is spread across many kinds of purchases, a flat-rate structure may be easier to track than categories with caps or sign-up steps.\nBe honest about effort, too. Some reward structures ask you to activate categories, track spending caps or plan redemptions around partner programs. If you would rather not do that, count the effort as a cost. You can [compare card types side by side](/compare/) before you look at any specific offer.",
      },
      {
        heading: "Read the costs before the benefits",
        body: "Review the issuer’s current fees and interest terms. A cardholder agreement describes the account terms; a promotional page does not tell the whole story. If borrowing is part of your plan, compare its cost before considering rewards.\nStart with the rates and fees table, which applications and agreements usually place near the top. It lists the APR for purchases, cash advances and balance transfers, along with fees such as the annual fee, the late fee and any foreign transaction fee. Copy each figure for every card on your shortlist so you are comparing the same items.\nIf you expect to carry a balance some months, put a number on it. In this illustration, keeping a $1,000 balance for a full year at a 24 percent APR costs roughly $240 in interest. A card that pays 2 percent back on $1,000 of purchases earns $20. The interest is twelve times the reward. You can try your own balance and rate in the [cost of carrying a balance calculator](/tools/#repayment).",
      },
      {
        heading: "Keep the decision small",
        body: "Compare two or three options using the same questions. Record what you know, what you still need to verify, and why each feature matters to you. The best shortlist is one you can explain without repeating an advertisement.\nA one-page table makes this easier. Put the cards across the top and use the same rows for each: annual fee, purchase APR, other fees you are likely to pay, how rewards are earned, how they are redeemed and anything you still need to confirm. Leave a cell blank rather than guessing. Blank cells tell you what to ask the issuer or look up in the agreement. The [card comparison workbook](/learn/card-comparison-workbook/) walks through the table one row at a time.\nWhen one card wins on your priority and the others win only on extras, you probably have your answer. When two are close, the one with lower costs and fewer conditions is usually easier to live with.",
      },
      {
        heading: "An example",
        body: "Here is an illustration with made-up numbers. Say you spend about $1,500 a month, or $18,000 a year, and about $500 a month of that is groceries. You pay your balance in full every month. One card type pays 1.5 percent on everything and has no annual fee, which comes to about $270 a year. Another pays 3 percent on groceries and 1 percent on everything else, with a $100 annual fee. That works out to $180 on groceries plus $120 on the rest, or $300, minus the $100 fee, leaving $200.\nIn this illustration the simpler card comes out ahead. Change the inputs, for example by doubling the grocery spending, and the answer can flip. That is why the math has to use your own spending, not a sample household. The [annual fee calculator](/tools/#rewards) runs the same comparison with your figures.",
      },
      {
        heading: "Before you apply",
        body: "Check your own credit reports through AnnualCreditReport.com before you apply, and [dispute anything that looks wrong](/learn/credit-report-error-checklist/). Then read the full terms for the specific card you choose, not just the summary on the offer page. Make sure the APR, fees and reward rules match what you wrote in your table.\nSome issuers offer a prequalification check that does not affect your credit scores. It can be useful, but it is not a guarantee of approval or of a particular rate or credit limit. A full application usually involves a hard inquiry. Once an account is open, give yourself a few statement cycles to learn how it works before you consider another.",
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
        body: "List each benefit and mark it as useful, uncertain, or irrelevant. Give uncertain benefits no value in your first comparison. This deliberately conservative approach helps keep an attractive headline from deciding for you.\nWork from the issuer’s current benefits page and the card’s terms, not from an ad. Put each benefit on its own line. Next to the useful ones, write the dollar value you would actually get in a normal year, based on what you already spend or already pay for. For example, a $100 credit toward a service you pay for anyway is worth close to $100 to you. A credit toward a service you would never buy is worth nothing, even if the page lists its full value.\nThen add the rewards you expect to earn, minus what a card with no annual fee would earn on the same spending. The fee card has to beat that alternative, not zero. The difference is a fairer measure of what the fee buys you. Our guides on [weighing rewards against what a card costs](/topics/rewards/rewards-after-costs/) cover this step in more depth.",
      },
      {
        heading: "Read the conditions",
        body: "Look for enrollment steps, eligible merchants, expiration dates, and how often a benefit renews. A credit that is inconvenient to redeem may be less useful to you than a smaller, simpler benefit.\nMany statement credits come with rules. Some apply only at certain merchants. Some are split into monthly amounts that expire if you do not use them that month. Some require you to enroll before a purchase counts. If a credit is paid in monthly pieces, ask whether you would really use it in all twelve months, not just the ones you remember.\nBenefits such as travel insurance or purchase protection usually come with conditions too, such as paying for the trip or item with the card. Read the benefit guide, which is often a separate document from the cardholder agreement, and note anything that would stop you from using a benefit. The [premium card profile](/cards/premium/) lists enrollment requirements and expiring credits among the things to watch.",
      },
      {
        heading: "Compare the ongoing experience",
        body: "Make one comparison for the first year and another without introductory incentives. Use current issuer documents to confirm annual fees and other charges. Revisit your reasoning when your spending or travel plans change.\nIntroductory incentives can make the first year look very different from the second. A one-time bonus may cover the fee in year one and then disappear. The fee usually comes back every year, so the second-year comparison, without the bonus, is the one that tells you whether to keep the card.\nNote the month the fee posts on your statement and set a reminder a few weeks before. That gives you time to redo the comparison, ask your issuer what options it has, or [decide whether to keep or close the card](/journal/keep-or-close-a-card/) before the next charge.",
      },
      {
        heading: "An example",
        body: "Here is an illustration with round numbers. Say a card charges a $250 annual fee. You estimate it would earn $400 a year in rewards on your spending, and a card with no annual fee would earn about $250 on the same spending. The extra rewards are worth $150. The card also includes a $200 travel credit you know you would use, and a monthly dining credit you mark as uncertain and value at zero. Your total is $150 in extra rewards plus $200 in credits, or $350. Against a $250 fee, the card comes out $100 ahead in this illustration.\nNow suppose the travel credit only works through a booking site you never use. Its value drops to zero, your total falls to $150, and the same card now costs you $100 more than it returns. You can [run your own numbers](/tools/#rewards) with the annual fee calculator, and a [rewards plan you can actually use](/learn/rewards-value-plan/) helps you estimate what your points or cash back are worth when you redeem them.",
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
        body: "The annual percentage rate describes an annualized borrowing rate. Read which APR applies to each transaction type and whether a promotional rate has an end date.\nMost cards list more than one rate. A purchase APR applies to everyday purchases. A cash advance APR, often higher, applies to cash withdrawals and similar transactions. A balance transfer APR applies to balances moved from another account. Some agreements also include a penalty APR that can apply after a late or returned payment. The agreement explains when a penalty rate can start and what it takes to return to the regular rate.\nMany card APRs are variable, which means they are tied to an index and can change when that index moves. Your statement shows the rates that applied during the billing period. To see every rate for a card in one place, read [the rates and fees box](/journal/credit-card-rates-fees-box/) at the top of the application or agreement.\nAs a rough illustration, divide the APR by 12 to get an approximate monthly rate. At an 18 percent APR, that is about 1.5 percent a month, so a $1,000 balance carried for one month would cost roughly $15 in interest. Many issuers calculate interest daily, so the figure on your statement can differ a little.",
      },
      {
        heading: "Grace period",
        body: "Some cards allow a period between the billing cycle’s end and payment due date when eligible purchases may avoid interest if the balance is paid in full. Check the agreement: a grace period is not guaranteed for every card or transaction.\nOn cards that offer one, keeping the grace period usually depends on paying the full statement balance by the due date. If you pay less than that, you can lose it. Interest may then apply to the unpaid amount and to new purchases from the day you make them, until you are paying in full again.\nTwo details catch people out. Cash advances usually have no grace period, so interest starts right away. And after you go back to paying in full, a final interest charge can still appear on the next statement for the days before your payment arrived. We explain that charge in [why interest showed up after you paid](/journal/interest-after-grace-period/).",
      },
      {
        heading: "Balance transfer",
        body: "A balance transfer moves an existing card balance to another account. Check transfer fees and how long any promotional rate lasts, alongside the rate that follows it.\nMost transfers carry a fee, often a percentage of the amount moved, which is added to the balance when the transfer posts. A promotional rate, if the offer includes one, lasts for a set period stated in the terms. Whatever balance remains when that period ends is charged at the rate that follows.\nHere is an illustration. Say you move a $3,000 balance with a 3 percent transfer fee. The fee is $90, so you start with $3,090 on the new account. If the promotional period lasts 12 months, you would need to pay about $258 a month to clear it before the regular rate begins. Paying less leaves a balance that starts accruing interest at the standard rate.\nCheck two more things in the agreement: how payments are applied when the account has balances at different rates, and whether new purchases on the same card keep a grace period while a transferred balance remains. For the full cost math and payoff planning, see [our guides to moving a balance](/topics/debt-repayment/balance-transfers/).",
      },
      {
        heading: "Cardholder agreement",
        body: "This is the document to consult for account terms, fees, and interest rates. Keep a copy or a link to your issuer’s current agreement so you can check details beyond the marketing page.\nThe agreement is longer than the summary you see when you apply, and it is the document that governs the account. It covers how interest is calculated, how payments are applied, which fees can be charged and when, how the issuer can change terms and how to dispute a charge. Issuers generally have to give you advance notice before certain significant changes, and the notice should say what is changing and when.\nYour issuer can send you a copy, and many issuers post their current agreements online. Save the version that applies to your account, along with any change-in-terms notices you receive. When a statement shows a fee or rate you did not expect, the agreement is where you check whether it was allowed. If a word in it is unfamiliar, look it up in our [glossary of card terms](/glossary/).",
      },
      {
        heading: "Fees",
        body: "The same rates and fees table lists the fees a card can charge. Common ones include an annual fee, a late fee, a returned payment fee, a foreign transaction fee on purchases made in another currency or through a merchant outside the United States, and fees for cash advances and balance transfers. Not every card charges every fee, and the amounts vary from card to card.\nA fee is easiest to judge when you tie it to your own habits. If you rarely buy anything abroad or from foreign merchants, a foreign transaction fee may never apply to you. If you sometimes pay late, the late fee and any penalty rate matter a great deal. Write down only the fees you are likely to trigger, and compare those across the cards you are considering.",
      },
      {
        heading: "Statement balance and minimum payment",
        body: "Each statement shows a few amounts worth knowing. The statement balance is what you owed when the billing cycle closed. The current balance includes activity since then, so it can be higher or lower. The minimum payment is the smallest amount you can pay by the due date to keep the account in good standing.\nPaying only the minimum keeps the account current, but most of the balance stays in place and interest keeps building on it. Your statement generally includes a notice estimating how long payoff would take, and what it would cost, if you paid only the minimum each month. Read it once for each card that carries a balance. Our post on [paying only the minimum](/journal/credit-card-minimum-payments/) walks through the math.\nTo see how a larger monthly payment changes the timeline, enter the balance and APR from your statement in the [cost of carrying a balance calculator](/tools/#repayment).",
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
// One placeholder photo per article (free Unsplash images, credited in public/images/covers/SOURCES.md).
// Replace the files, keeping the slug names, when real photography is ready.
const photographed = new Set([
  "annual-fee-checklist",
  "authorized-user-agreement",
  "autopay-payment-did-not-post",
  "balance-transfer-cost-checklist",
  "balance-transfer-payoff-check",
  "bank-text-verification",
  "cant-pay-credit-card-minimum",
  "card-application-denied-next-steps",
  "card-comparison-workbook",
  "cfpb-card-trends-update-2026",
  "clicked-card-alert-link",
  "college-credit-card-agreements-2026",
  "credit-card-minimum-payments",
  "credit-card-rates-fees-box",
  "credit-card-repayment-plan",
  "credit-card-terms",
  "credit-freeze-or-fraud-alert",
  "credit-limit-increase-questions",
  "credit-report-error-checklist",
  "credit-report-review-routine",
  "debt-snowball-vs-avalanche",
  "fake-card-issuer-call",
  "find-your-card-fit",
  "flat-rate-vs-category-rewards",
  "interest-after-grace-period",
  "keep-or-close-a-card",
  "late-payment-on-credit-report",
  "lost-card-first-steps",
  "lower-limit-higher-utilization",
  "monthly-card-payment-routine",
  "multi-card-payoff-calendar",
  "prepare-hardship-call",
  "purchase-grace-period",
  "refund-after-statement",
  "rewards-after-costs",
  "rewards-before-closing-card",
  "rewards-redemption-value-changes",
  "rewards-value-plan",
  "statement-balance-vs-current-balance",
  "suspicious-alert-response-plan",
  "unfamiliar-charge-checklist",
  "utilization-after-paying",
  "which-card-to-pay-first",
  "why-credit-scores-differ",
]);
function withPhoto<T extends Article>(a: T): T {
  const photo = photographed.has(a.slug) ? `/images/covers/${a.slug}.jpg` : undefined;
  return { ...a, image: photo || a.image, coverImage: photo || a.coverImage || articleCovers[a.topic || "credit-cards"] };
}
const localArticles = [
  ...articles,
  ...fieldNotes,
  ...(blogs as Article[]),
  ...debtGuides,
  ...newGuides,
  ...newBlogPosts,
  ...newsPosts,
].map((a) => withReadingData(withPhoto(a)));
const focusedPostSlugs = [
  "annual-fee-checklist",
  "keep-or-close-a-card",
  "purchase-grace-period",
  "credit-card-minimum-payments",
  "credit-freeze-or-fraud-alert",
];
const blogSlugs = new Set([...(blogs as Article[]), ...newBlogPosts].map((post) => post.slug).concat(focusedPostSlugs));
const newsSlugs = new Set(newsPosts.map((post) => post.slug));
export function isBlogPost(slug: string) {
  return blogSlugs.has(slug);
}
export function isNewsPost(slug: string) {
  return newsSlugs.has(slug);
}
export function getBlogPosts() {
  return localArticles.filter((article) => isBlogPost(article.slug));
}
export function getGuides() {
  return localArticles.filter((article) => !isBlogPost(article.slug) && !isNewsPost(article.slug));
}
export function getArticles() {
  return localArticles;
}
export function getArticle(slug: string) {
  return getArticles().find((article) => article.slug === slug);
}
const articleInlineMedia: Record<string, [{ src: string; alt: string }, { src: string; alt: string }]> = {
  "credit-cards": [
    { src: "/images/article/credit-cards-b.jpg", alt: "Generic silver payment card on a light table" },
    { src: "/redesign/card-hand.webp", alt: "Unbranded card held in a hand" },
  ],
  rewards: [
    { src: "/images/article/rewards-a.jpg", alt: "Map and travel items arranged on a table" },
    { src: "/images/article/rewards-b.jpg", alt: "Compass resting on a map" },
  ],
  "credit-health": [
    { src: "/images/article/credit-health-a.jpg", alt: "Financial charts and a phone on a desk" },
    { src: "/images/article/credit-health-b.jpg", alt: "Calculator and charts on a worktable" },
  ],
  "payments-costs": [
    { src: "/images/article/payments-costs-a.jpg", alt: "Calculator and notepad on a light table" },
    { src: "/images/article/payments-costs-b.jpg", alt: "Calculator, notebook and coins on a desk" },
  ],
  "debt-repayment": [
    { src: "/images/article/debt-repayment-a.jpg", alt: "Person reviewing figures beside a calculator" },
    { src: "/images/article/debt-repayment-b.jpg", alt: "Calculator and cash on a blue surface" },
  ],
  "security-disputes": [
    { src: "/images/article/security-disputes-a.jpg", alt: "Padlock resting on a keyboard" },
    { src: "/images/article/security-disputes-b.jpg", alt: "Magnifying glass above a generic card" },
  ],
};
export function getArticleInlineMedia(topic?: string) {
  return articleInlineMedia[topic || "credit-cards"];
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
