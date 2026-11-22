// Keep previously published subject URLs working as the taxonomy grows.
export const subjectMoves: Record<string, { slug: string; subtopic: string }> =
  {
    "payments-costs/paying-down-balances": {
      slug: "debt-repayment",
      subtopic: "repayment-plans",
    },
    "payments-costs/payment-difficulties": {
      slug: "debt-repayment",
      subtopic: "payment-difficulties",
    },
  };
