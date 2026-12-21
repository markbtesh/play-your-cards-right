// Placeholder discussion shown under blog posts until real comments are connected.
// Reader names are fictional. Replace or remove before the site is indexed.
export type SampleThread = { name: string; body: string; reply: string };

export const sampleThreads: Record<string, SampleThread[]> = {
  "credit-cards": [
    { name: "Jordan K.", body: "If I'm only comparing two card types, which costs should I write down first?", reply: "Start with the annual fee and the purchase APR, then any fee your habits would trigger, like a foreign transaction fee if you travel. Rewards come after the costs are clear." },
    { name: "Amara S.", body: "Does closing my oldest card always hurt my score?", reply: "Not always, but closing it removes that card's available credit, which can raise your utilization if you carry balances elsewhere. Look at your remaining limits before you decide." },
  ],
  rewards: [
    { name: "Chris D.", body: "How do I compare points with cash back when the value of a point changes?", reply: "Use the value you would actually redeem at, not the best case. If you usually take statement credits, value your points at that rate." },
    { name: "Nina P.", body: "Can a card with an annual fee make sense if I rarely travel?", reply: "It can, if the rewards and benefits you will really use are worth more than the fee. Run your own spending through the fee calculator before deciding." },
  ],
  "credit-health": [
    { name: "Sam R.", body: "I paid my card in full but my report still shows a balance. Is that an error?", reply: "Usually not. Many issuers report the statement balance, so a payment made after the statement closes may not appear until the next reporting cycle." },
    { name: "Leah M.", body: "How often should I check my credit reports?", reply: "You can get free reports from each of the three nationwide bureaus at AnnualCreditReport.com. Checking before a big application gives you time to fix an error." },
  ],
  "payments-costs": [
    { name: "Marcus T.", body: "If I pay the statement balance, do I owe interest on purchases made after the statement closed?", reply: "If your card has a grace period and you pay the full statement balance by the due date, new purchases generally won't accrue interest. Your agreement explains how your issuer applies it." },
    { name: "Ivy L.", body: "My autopay is set to the minimum. Could that cost me my grace period?", reply: "It can. Paying only the minimum leaves a balance, so interest may apply. Setting autopay to the full statement balance avoids that on cards that offer a grace period." },
  ],
  "debt-repayment": [
    { name: "Dana W.", body: "Snowball or avalanche if my balances are about the same size?", reply: "When balances are similar, paying the highest APR first usually costs less. The snowball still helps if quick wins keep you going." },
    { name: "Omar H.", body: "Should I pause extra payments to build a small savings cushion?", reply: "A small cushion can keep one surprise bill from going back on the card. Keep paying every minimum on time while you build it." },
  ],
  "security-disputes": [
    { name: "Tom B.", body: "I got a text about a blocked card with a link in it. What should I do?", reply: "Don't use the link. Call the number on the back of your card or sign in through the issuer's official app to check the account." },
    { name: "Grace F.", body: "Do I need both a credit freeze and a fraud alert?", reply: "They do different jobs. A freeze restricts access to your report, and a fraud alert asks lenders to verify your identity. Some people use both after a data breach." },
  ],
};
