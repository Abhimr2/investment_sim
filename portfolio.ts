import { createInterface } from "node:readline/promises";
import { calculateEndingBalance } from "./calculator.ts";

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
        const endBalance = calculateEndingBalance(balance, stockSplit, bondSplit, cashSplit);
        console.log(endBalance);
      }
    }
  }
}

terminal.close();