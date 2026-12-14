import { createInterface } from "node:readline/promises";

const terminal = createInterface({
  input: process.stdin,
  output: process.stdout,
});

const amountText = (await terminal.question("Starting amount in dollars? ")).trim();
const balance: number = Number(amountText);

if(amountText === "" || !Number.isFinite(balance) || balance <= 0) {
  console.log("Enter a whole number of zero or more.");
} else {
  const stockText = (await terminal.question("What percent of the starting amount will go towards stocks? ")).trim();
  const stockSplit = Number(stockText);

  if(stockText === "" || !Number.isInteger(stockSplit) || stockSplit < 0) {
    console.log("Enter a whole number of zero or more.");
  } else {
    const bondText = (await terminal.question("What percent of the starting amount will go towards bonds? ")).trim();
    const bondSplit = Number(bondText);

    if(bondText === "" || !Number.isInteger(bondSplit) || bondSplit < 0) {
      console.log("Enter a whole number of zero or more.");
    } else {
      const cashText = (await terminal.question("What percent of the starting amount will go towards cash? ")).trim();
      const cashSplit = Number(cashText);

      if(cashText === "" || !Number.isInteger(cashSplit) || cashSplit < 0) {
        console.log("Enter a whole number of zero or more.");
      } else if ((cashSplit + bondSplit + stockSplit) !== 100) {
        console.log(`The percentages must add up to 100. Your's add up to ${cashSplit + bondSplit + stockSplit}.`);
      } else {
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

        console.log(endBalance);
      }
    }
  }
}

terminal.close();