// Question 1: Closure-Based Counter Implementation

function createCounter() {
  let count = 0;

  return {
    increment: function () {
      count++;
      console.log("Current count:", count);
    },
    decrement: function () {
      count--;
      console.log("Current count:", count);
    },
    current: function () {
      console.log("Current count:", count);
    }
  };
}

const counter1 = createCounter();
counter1.increment();
counter1.increment();
counter1.decrement();

const counter2 = createCounter();
counter2.increment();
counter2.increment();
counter2.increment();



// Question 2: Simulating Private Variables with Closures

function createBankAccount() {
  let balance = 0;
  let transactions = [];

  return {
    deposit: function (amount) {
      balance += amount;
      transactions.push(`Deposited: ${amount}`);
      console.log("Deposited:", amount);
    },
    withdraw: function (amount) {
      if (amount > balance) {
        console.log("Insufficient balance");
        transactions.push(`Failed withdrawal: ${amount}`);
      } else {
        balance -= amount;
        console.log("Withdrawn:", amount);
        transactions.push(`Withdrawn: ${amount}`);
      }
    },
    checkBalance: function () {
      console.log("Balance:", balance);
    },
    transactionHistory: function () {
      console.log("Transactions:", transactions);
    }
  };
}
const account = createBankAccount();
account.deposit(500);
account.withdraw(200);
account.withdraw(400);
account.checkBalance();
account.transactionHistory();

console.log(account.balance);
