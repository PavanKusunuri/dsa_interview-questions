class Bank {
  constructor(balance) {
    this.balance = balance;
  }

  valid(account, money = 0) {
    return account >= 1 && account <= this.balance.length && this.balance[account - 1] >= money;
  }

  transfer(account1, account2, money) {
    if (!this.valid(account1, money) || !this.valid(account2)) return false;
    this.balance[account1 - 1] -= money;
    this.balance[account2 - 1] += money;
    return true;
  }

  deposit(account, money) {
    if (!this.valid(account)) return false;
    this.balance[account - 1] += money;
    return true;
  }

  withdraw(account, money) {
    if (!this.valid(account, money)) return false;
    this.balance[account - 1] -= money;
    return true;
  }
}

module.exports = { Bank };
