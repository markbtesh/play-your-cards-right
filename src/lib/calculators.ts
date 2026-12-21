export function utilization(balance: number, limit: number) { return balance / limit * 100; }
export function payoff(balance: number, apr: number, payment: number) {
  const rate = apr / 1200;
  const monthlyInterest = balance * rate;
  if (payment <= monthlyInterest) return { months: null, interest: null, total: null, monthlyInterest };
  let remaining = balance, interest = 0, months = 0;
  while (remaining > 0 && months < 600) {
    const charge = remaining * rate;
    interest += charge;
    remaining += charge - payment;
    months++;
  }
  return { months, interest, total: balance + interest, monthlyInterest };
}
export function feeValue(spend: number, rate: number, fee: number) {
  const earned = spend * 12 * rate / 100;
  return { earned, fee, net: earned - fee };
}
