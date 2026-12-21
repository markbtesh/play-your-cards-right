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
    title: "How to make a credit card repayment plan",
    description:
      "List what you owe, cover the minimums, and see how much extra your budget allows.",
    takeaway:
      "Start with a complete account list and a realistic payment budget. The plan needs to fit your cash flow before you choose which balance to tackle first.",
    image: "/images/statements-desk.webp",
    sources: [budget, toolkit],
    sections: [
      {
        heading: "Start with the accounts, not a payoff date",
        body: "Open the latest statement for each account. Record the balance, purchase APR, minimum payment, due date and any promotional end date. Note separate transaction balances where different rates apply. A total balance is useful, but it does not show which payment is due first or which rate is about to change.\nInclude every card that carries a balance, even a store card you rarely use or an account with a few dollars left on it. Small balances are easy to forget, and missing the minimum on one can still lead to a late fee. If you are not sure the list is complete, compare it with the accounts on your credit report, which you can request through AnnualCreditReport.com.\nUse one row per account and date the list. Keep account identifiers out of shared worksheets. The CFPB toolkit includes debt logs, bill calendars and cash-flow tools if you prefer a prepared worksheet.\nAdd two columns: the amount of your last payment and the date it posted. Comparing those with the next statement shows whether each balance moved the way you expected. If several due dates land in the same week, mark that now. A [payoff calendar that covers every card](/learn/multi-card-payoff-calendar/) makes those clusters easier to see before they collide with rent or another fixed bill.",
      },
      {
        heading: "Find the payment budget you can sustain",
        body: "Compare take-home income with housing, food, utilities, transport, other essential expenses and existing commitments. Include irregular bills you already know about. Consumer.gov recommends building a written budget from your bills and income records, then comparing actual spending with the plan each month.\nUse figures from the last two or three months of account records rather than estimates. Your checking account shows what actually went to groceries, fuel and subscriptions, and those totals can differ from what you would guess. For a bill that arrives once or twice a year, such as an insurance premium or a vehicle registration, divide the amount by the number of months until it is due and set that much aside each month.\nDecide how you will handle a surprise expense. Some people keep a small cash cushion so that one repair does not go straight back onto a card. Whether that fits your situation is your decision; the worksheet just puts the trade-off on paper. If you want to see how a balance behaves when only the required amount goes in each month, [read what paying only the minimum does](/journal/credit-card-minimum-payments/) before you settle on a figure.\nFor an illustration, suppose $3,200 of monthly income leaves $350 after non-card spending and planned savings. If the combined card minimums are $210, that leaves $140 for additional card payments. The $350 is the total card budget; adding $140 to it again would double-count the extra money. These invented figures illustrate the worksheet, not a recommended budget.",
      },
      {
        heading: "Separate a payment shortfall from a strategy choice",
        body: "If the available amount does not cover the required minimums, choosing between payoff methods does not resolve the shortfall. Use the payment-difficulties guide to prepare an issuer conversation. If you can cover the minimums, compare payoff strategies for directing any extra payment.\nThe illustration above passes that test. The $350 covers the $210 of minimums, so the plan can move on to the $140. Had the card budget come in below $210, no payoff order would close the gap, because the minimums alone would not be covered. The next step in that case is contacting each issuer before a payment is missed.\nWhen the minimums are covered, the remaining question is [which card gets the extra $140](/journal/which-card-to-pay-first/). Every other account still receives its required minimum. Write the chosen order at the top of the worksheet so it does not drift from month to month.\nKeep timing visible too. A budget that balances over a whole month can still run short before payday. Add income dates beside due dates before scheduling withdrawals.\nSay you are paid on the 1st and the 15th. A card due on the 12th draws on the first paycheck, and a card due on the 20th can come from the second. Some issuers let you ask for a different due date. Check whether yours does, and confirm the new date on a statement before relying on it.",
      },
      {
        heading: "Review the plan against the next statement",
        body: "After payments post, update each balance and the remaining amount due. Compare actual spending with the budget and record new fees or rate changes. Adjust the plan when income or expenses change instead of treating the original payment amount as permanent.\nPick one day each month for the review, such as the day after the last of your statements arrives. On each statement, confirm that your payment posted for the amount you sent, note the interest charged and look for new purchases. New spending on a card you are paying down can cancel out the extra payment.\nIf a card shows interest you did not expect after a large payment, [find out why interest can appear after you pay](/journal/interest-after-grace-period/) before assuming the statement is wrong. If something still looks incorrect, contact your issuer and note the date and what you were told.\nWhen an account is paid off, its minimum drops out of the $210. In the illustration the card budget stays at $350, so the amount available for the next target grows. Move that money to the next account on your list the same month, rather than letting it slip back into everyday spending.\nThe [repayment calculator](/tools/#repayment) can illustrate one fixed-rate balance with no new purchases. Its assumptions are narrower than a real wallet with several rates, changing minimums or promotional terms. Use the result as a scenario to inspect, rather than a promised finish date.",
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
        body: "Write down each balance, APR and required minimum. Establish the amount available for all debt payments before ranking accounts. These methods address where extra money goes; they are not a reason to skip another account’s minimum.\nThink of the monthly budget in two parts. The first part pays every required minimum on time. The second part is whatever remains, and it is the only money the snowball and the avalanche decide about. Say your budget for card payments is $400 and the minimums add up to $300. Either method is choosing a target for $100, not for $400.\nTake the figures from your latest statements rather than from memory. On many cards the minimum changes as the balance changes, so a number from an old bill may be out of date.\nIf the minimums themselves are unaffordable, start with [payment difficulties](/learn/cant-pay-credit-card-minimum/). The highest-rate-versus-smallest-balance decision comes after that immediate question.",
      },
      {
        heading: "The avalanche begins with the highest rate",
        body: "The highest-interest method directs the extra payment to the debt with the highest interest rate while maintaining minimums on the others. Once that balance is cleared, move the available payment to the next-highest rate. The CFPB describes this as a way to tackle costlier debt first.\nThe rate matters independently of the balance. A smaller account can have the highest APR, so ordering by balance and ordering by rate sometimes produce the same first target.\nThe case for the avalanche is arithmetic. Each extra dollar paid on the highest-rate balance stops that dollar from accruing interest at the highest rate, so with the same accounts and the same budget it can mean less interest overall. The drawback is pace. If the highest-rate account also carries a large balance, it may be many months before any account reaches zero.\nCheck which rate applies before you rank. One card can carry a purchase rate, a cash advance rate and a promotional rate at the same time. Many statements include an interest charge table that lists each rate beside the balance it applies to. Check your cardholder agreement for how payments are applied when an account has several rates.",
      },
      {
        heading: "The snowball begins with the smallest balance",
        body: "The snowball method targets the smallest debt while keeping minimum payments on the others. When it is repaid, its payment joins the money directed at the next-smallest balance. Clearing accounts sooner may make progress more visible. The trade-off is that a higher-rate debt may remain outstanding longer.\nThe case for the snowball is momentum. Each cleared account removes a payment and a deadline from your month, which can make the plan simpler to run. If you have started plans before and dropped them, having fewer accounts to track may matter to you more than the interest difference.\nThe cost is the interest that keeps building on the higher-rate balance while you work on the smaller one. How large that cost is depends on the gap between the rates, the size of the balances and how long the small account takes to clear. When the smallest balance also has the highest rate, the two methods agree and there is no trade-off to weigh. If you are still torn, [set interest savings beside the momentum of a smaller balance](/journal/which-card-to-pay-first/) using your own accounts.",
      },
      {
        heading: "Compare the same example both ways",
        body: "Consider three fictional accounts: $600 at 18% APR, $2,400 at 29% APR and $4,000 at 22% APR. After all minimums are covered, another $100 is available. Snowball sends it to the $600 account. Avalanche sends it to the $2,400 account.\nThat identifies a starting order, not a payoff forecast. A full comparison also needs the payment rules, interest calculations and future activity. An expiring promotional rate can change the order, so record its end date rather than treating today’s APR as permanent.\nFor a rough sense of the interest involved, divide each APR by 12 and apply it to the balance. In this illustration the $600 account accrues about $9 in a month, the $2,400 account about $58 and the $4,000 account about $73. The $4,000 account produces the most interest in dollars because it is the largest, but the avalanche still targets the 29% account, because each extra dollar paid there avoids interest at the highest rate. Your issuer’s actual method may use a daily rate, so treat these figures as approximations.\nTo look at one account on its own, enter its balance, rate and a monthly payment into the [cost-of-carrying-a-balance calculator](/tools/#repayment). It models one fixed-rate balance at a time, so it can show how a larger payment shortens that account’s timeline, but it cannot run the whole three-account plan.",
      },
      {
        heading: "What happens when the first account is paid off",
        body: "Under either method, the money does not disappear when a target reaches zero. The cleared account’s former minimum and the extra amount both move to the next target, while every other account keeps receiving its minimum. This rollover is where the snowball gets its name, and the avalanche uses it too.\nIn the illustration, say the $600 account had a $25 minimum. Once the snowball clears it, $125 a month goes to the $2,400 account on top of that account’s own minimum. Under the avalanche, the $2,400 account is cleared first, its payment then rolls to the $4,000 account at 22%, and the $600 account at 18% comes last.\nThe rollover only works if the freed-up amount reaches the next debt. Schedule the larger payment for the next due date so it does not fold back into everyday spending. Putting each switch on a [payoff calendar across your cards](/learn/multi-card-payoff-calendar/) shows when the target changes and how much moves with it.",
      },
      {
        heading: "Choose an order and a review point",
        body: "Use the CFPB worksheet to write down the approach you intend to follow. Revisit it when a balance clears, a promotional period ends or your payment budget changes. Keep the total payment budget consistent when comparing scenarios so that a larger payment does not get mistaken for a better method.\nIf the budget itself changes, [rework the monthly payment budget](/learn/credit-card-repayment-plan/) first, then rerun the comparison with the new extra amount. Between reviews, keep the target card out of everyday spending so each statement shows the balance moving in one direction.",
      },
    ],
  },
  {
    slug: "credit-card-minimum-payments",
    title: "What happens when you pay only the minimum?",
    description:
      "See how interest and new purchases affect your balance and payoff time.",
    takeaway:
      "The minimum payment is the required amount shown for that bill. It is different from a fixed payoff plan, and paying it can leave interest-bearing debt outstanding.",
    image: "/images/statements-desk.webp",
    sources: [minimum, agreement],
    sections: [
      {
        heading: "Use the amount on the current statement",
        body: "Find the minimum due and the payment deadline on the latest bill. Read them separately from the statement balance and current balance. The minimum is an account requirement; it is not an estimate of what clears the whole balance. Missing it can lead to a late fee and violate the account agreement.\nThe payment information near the top of the statement usually shows the new balance, the minimum and the deadline together. Write the minimum and the deadline into your calendar on the day the statement arrives. A [short monthly payment routine](/learn/monthly-card-payment-routine/) turns that check into a habit instead of a scramble.\nDo not build a permanent plan around a percentage remembered from a previous bill. Check the current requirement and any payments already credited toward it.",
      },
      {
        heading: "Read the repayment comparison carefully",
        body: "Your statement may compare paying only minimums with a monthly amount estimated to repay the balance in three years. The CFPB explains that these estimates are based on the statement balance and exclude future purchases. A three-year illustration is not the minimum you are required to pay or a guarantee that later spending will also be cleared.\nIf your statement has that box, read both rows. One estimates how long repayment would take, and the total you would pay, if you made only the minimum each month. The other shows the monthly payment estimated to clear the balance in three years and the total under that approach. The gap between the two totals is the extra interest that comes from repaying more slowly.\nIf the minimum falls as the balance falls, continuing to pay only that smaller amount can extend repayment. Compare the statement’s estimate with a payment you can sustain rather than assuming a lower required payment means the plan is finished.\nTo try a figure between the two, enter your balance, rate and a monthly payment into the [cost-of-carrying-a-balance calculator](/tools/#repayment). Like the statement estimate, it leaves out new purchases, and it assumes one fixed rate.",
      },
      {
        heading: "Distinguish a payment from progress on principal",
        body: "Here is simplified arithmetic: start with $1,000, add $20 of interest and subtract a $50 payment. With no other activity, the result is $970. Only $30 of that payment reduced the starting balance. This illustration does not calculate a real issuer’s interest or minimum-payment formula.\nNow add $80 of new purchases to that same illustration. The resulting balance is $1,050. Making a payment and seeing the balance rise can coexist when new activity outweighs the reduction.\nEach statement shows the pieces you need to see this for yourself: payments credited, interest charged, fees and new purchases. Write those four lines down for a few months in a row. If the interest line is close to the size of your payment, most of the payment is going to interest and the balance will move slowly.\nNew purchases can also cost more than they appear to. On many cards, carrying a balance from one month to the next means purchases start accruing interest right away instead of getting a grace period on new purchases. Check your cardholder agreement for how your account handles it.",
      },
      {
        heading: "Turn the bill into a next step",
        body: "Compare the required minimum, your planned payment and any scheduled withdrawal before making another payment. Track interest and new spending on the following statement. Use the repayment-plan guide to bring multiple accounts together. If the minimum does not fit your available budget, move to the payment-difficulties guide rather than relying on a calculator to solve a cash-flow shortfall.\nIf you can pay more than the minimum on more than one card, the next question is [which balance gets the extra money first](/learn/debt-snowball-vs-avalanche/). Keep every minimum current while you decide.\nIf you expect to call your issuer because the minimum no longer fits, [get ready for that call](/journal/prepare-hardship-call/) before the deadline. Have the balance, the minimum and the amount you can actually pay written down, and ask for any arrangement in writing.",
      },
    ],
  },
  {
    slug: "balance-transfer-cost-checklist",
    title: "How to calculate the cost of a balance transfer",
    description:
      "Compare the transfer fee, promotional rate and payment needed before the offer ends.",
    takeaway:
      "Compare the transfer fee, the time available to repay and the rate afterward. A zero promotional rate can still come with fees and different rules for new purchases.",
    image: "/images/card-desk.webp",
    sources: [transferFee, transferPurchases, counseling],
    sections: [
      {
        heading: "Write down the complete terms",
        body: "Record the amount you would move, the transfer fee, promotional rate, end date and rate that applies afterward. Check whether the request has a separate deadline and how the fee affects the amount you need to repay. The CFPB confirms that a zero-percent rate does not prevent an issuer from charging a balance-transfer fee.\nFind those terms in writing before you request anything. For a new card, the transfer rate and fee appear in the rates and fees box that comes with the application. For an offer on a card you already have, read the offer’s own terms and the cardholder agreement it points to. Check whether the fee has a minimum dollar amount, since on a small transfer that floor can cost more than the percentage alone.\nA lower rate is only part of the comparison. The total cost also depends on how much you repay during the promotion and what remains afterward.\nNote how long the transfer may take to complete. Until it posts, the original account still needs its payment, so keep paying that card until a statement shows the balance has moved.",
      },
      {
        heading: "Do the fee arithmetic before comparing payments",
        body: "Suppose a fictional transfer moves $3,000 with a 3% fee. The fee is $90. If it is added to the balance, the amount to clear is $3,090. Dividing that by 15 equal monthly payments gives $206. This assumes zero interest throughout those 15 payments, no new activity and no other charges.\nThat arithmetic is not an account offer or an approval prediction. Confirm how many actual payment opportunities fall before the promotional end date. If your budget only supports $150 per month, fifteen payments total $2,250, leaving $840 under these simplified assumptions.\nThen look at what the $840 left in that example would cost. Once the promotion ends, it accrues interest at the rate that applies afterward. If that rate were 24% in this illustration, a rough monthly estimate is 2% of $840, or about $17 for the first month, before any payment. Use the actual rate from your terms, not this example figure.\nRepeat the arithmetic with your own figures: the amount moved, the fee, the number of payments before the end date and the payment your budget supports. If the payment needed to clear the balance is more than your budget allows, write down what is likely to remain and the rate it will carry. That way the end of the promotion is a planned step, not a surprise.",
      },
      {
        heading: "Keep purchase treatment separate",
        body: "A transfer’s promotional APR may not apply to new purchases. The CFPB warns that carrying a transferred balance can cause purchases to accrue interest even when the transfer itself has a zero rate. Review the purchase grace period and account-specific terms before using the same account for spending.\nHere is how that can look. Say you transfer $3,000 at a zero promotional rate and later put $200 of groceries on the same card. If the account does not give a grace period on purchases while the transferred balance is outstanding, the $200 can start accruing interest at the purchase rate even though the $3,000 does not. Ask your issuer how payments are applied across the different balances before you add any spending. One way to keep the two apart is to leave the transfer card out of everyday use during the promotion.\nKeep a written record of the promotion’s end date and check the first statement against the terms you read. Put that date, and the last payment before it, on a [payoff calendar](/learn/multi-card-payoff-calendar/) beside your other card payments.",
      },
      {
        heading: "Compare the alternative on total cost",
        body: "Set the same monthly payment budget beside the cost of keeping the existing balance. Include the fee and any remaining balance after the promotion. A consolidation loan is a different product; compare its fees, rate and term as well. The CFPB notes that a lower monthly consolidation payment can reflect a longer repayment period, potentially increasing overall cost.\nTo estimate the existing side, enter the current balance, its rate and the payment you plan to make into the [cost-of-carrying-a-balance calculator](/tools/#repayment) and note the interest total. For the transfer side, add the fee to any interest on a balance left after the promotion. The calculator does not model fees or promotional periods, so treat both totals as rough figures for the same payment.\nIf you are weighing two transfer options, run the same steps for each with the same amount and the same monthly payment. That way the only differences left are the fee, the length of the promotion and the rate afterward.\nIf the workable payment is below the required minimums, [begin with assistance](/learn/cant-pay-credit-card-minimum/) rather than assuming another account will make the debt affordable.",
      },
      {
        heading: "Check the first statements after the transfer",
        body: "When the first statement after the transfer arrives, compare it with the terms you wrote down. Confirm the amount moved, the fee charged, the promotional rate shown and its end date. If anything differs from the offer, contact the issuer, ask for an explanation and note the date and what you were told.\nCheck the original account as well. Its balance should fall by the amount transferred. Interest or purchases that posted before the transfer completed may still be owed there, so look for a small remaining balance and pay it.\nSet the monthly payment from the arithmetic above rather than from the minimum shown on the statement. A minimum on a promotional balance can be well below what it takes to clear the balance before the end date. If that payment has to fit beside other card bills, [plan it within your full monthly budget](/learn/credit-card-repayment-plan/).",
      },
    ],
  },
  {
    slug: "cant-pay-credit-card-minimum",
    title: "What to do if you can’t make the minimum payment",
    description:
      "Work out what you can pay and what to ask when you call your issuer about assistance.",
    takeaway:
      "Contact the issuer promptly if you cannot make the minimum. Explain what you can afford, ask about the terms of any assistance, and keep a written record.",
    image: "/images/credit-report-review.webp",
    sources: [assistance, ftc, counseling],
    sections: [
      {
        heading: "Make contact before the problem grows",
        body: "The CFPB recommends contacting the card company as soon as you believe you cannot make the minimum. You do not need to wait until the account is already overdue to ask about help. Use the number on your card or statement, or a trusted route in the issuer’s app. If you write through the app or website instead of calling, save a copy of what you sent and any reply.\nExplain why paying is difficult, the amount you can afford and when you expect normal payments to become possible. Requesting help does not guarantee a program, a rate reduction or a particular credit-reporting outcome.\nCalling before the deadline gives you time to compare what is offered with your budget and to ask follow-up questions without a missed payment already on the account. If you are unsure what to say, [plan the call before you dial](/journal/prepare-hardship-call/). The summary in the next step gives you most of what you need.",
      },
      {
        heading: "Have a short account summary ready",
        body: "Prepare the current balance, minimum due, deadline and any payment already scheduled. Beside them, record the amount available after essential expenses. Separate a one-time timing issue from an ongoing monthly shortfall.\nWork out that available amount from a written budget, not a guess. Start with take-home pay for the month, then subtract essential costs such as housing, food, utilities, transport and insurance. What is left is the most you can offer across all your debts, and it may be less than the combined minimums. If you have not done this before, [build a written monthly budget](/learn/credit-card-repayment-plan/) first.\nFor example, a note could read: “The minimum is $120. I can pay $70 this month. My income changed on this date, and I need to discuss what happens next.” The figures are illustrative; the useful part is making the shortfall and timing clear instead of committing to an amount you cannot sustain.\nIf you owe on more than one card, prepare a line like that for each account before the first call. Offering one issuer more than your budget allows can leave another account short a few days later. Extending the illustration, say a second card has a $60 minimum and you have $130 in total. Offering $70 on the first card leaves exactly $60 for the second. Offering $100 would leave the second card $30 short.",
      },
      {
        heading: "Ask what an arrangement would change",
        body: "Ask about the payment amount, interest rate, fees, duration, account use and credit reporting. Confirm what happens when assistance ends or if a payment is missed. Ask whether an existing autopay instruction needs changing and request the terms in writing before relying on the arrangement.\nWrite each answer beside the question as you go. Useful details include the reduced payment and the date it is due, how many months the arrangement lasts, whether you can keep using the card, and what the rate and payment will be once it ends. If the representative mentions a fee, ask for the amount and when it is charged.\nKeep the conversation date, the representative’s name or reference number, and the agreed next action. Compare the written terms with your understanding of the call.\nWhen the written confirmation arrives by letter, email or secure message, check the payment amount and start date first. If they differ from what you were told, contact the issuer again before the first reduced payment is due, and keep both versions with your notes.",
      },
      {
        heading: "Understand the kind of help being offered",
        body: "Credit counseling, debt settlement and consolidation are different services. Counseling can include a budget review and discussion of a debt management plan. Ask about fees and services; nonprofit status alone does not establish that help is free or suitable.\nIf a counselor suggests a debt management plan, ask how payments would reach your creditors, what the monthly fee would be, how long the plan is expected to last and whether any accounts would need to be closed. Get those details in writing before you agree. Then set the plan beside what your issuer offered directly, writing down the monthly payment, total fees and expected length for each.\nDebt settlement can involve being asked to stop paying creditors and carries risks. Review the CFPB and FTC guidance before signing a service contract. For a complicated situation, a qualified counselor can review the whole budget and explain options that a general article cannot select for you.\nBe cautious with offers that reach you first. If a caller says they are from your issuer and offers a new arrangement, end the call and [verify it through a number you trust](/journal/fake-card-issuer-call/), such as the one on your card. Do not share account details with, or pay, a company that contacted you unexpectedly until you have checked who it is.",
      },
      {
        heading: "If a payment has already been missed",
        body: "Contact the issuer even if the deadline has passed. Ask what amount would bring the account current, whether a late fee was charged and whether it can be reviewed, and what status the account will show once you pay. Add the answers to the same notes as your earlier calls.\nConfirm that any payment you made has posted by checking the account online or on the next statement. If you think a missed payment has been reported, read [what to do about a late mark on your credit report](/journal/late-payment-on-credit-report/) and request your reports through AnnualCreditReport.com to see exactly what is listed.\nOnce normal payments are possible again, rebuild the budget for the coming months and decide [which balance gets any extra money first](/learn/debt-snowball-vs-avalanche/). Keep the written terms of any arrangement until it has ended and the statements match what you agreed.",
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
