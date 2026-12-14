export function calculateEndingBalance(
  balance: number,
  stockSplit: number,
  bondSplit: number,
  cashSplit: number,
): number {
  const stockPortion = balance * (stockSplit * 0.01);
  const bondPortion = balance * (bondSplit * 0.01);
  const cashPortion = balance * (cashSplit * 0.01);
  
  const stockTurn = -0.3;
  const bondTurn = -0.1;
  const cashTurn = 0;
  
  const endStock = stockPortion * (1 + stockTurn);
  const endBond = bondPortion * (1 + bondTurn);
  const endCash = cashPortion * (1 + cashTurn);
  
  const endBalance = endStock + endBond + endCash;

  return endBalance;
}