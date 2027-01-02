class ATM {
  constructor() {
    this.values = [20, 50, 100, 200, 500];
    this.counts = [0, 0, 0, 0, 0];
  }

  deposit(banknotesCount) {
    banknotesCount.forEach((c, i) => (this.counts[i] += c));
  }

  withdraw(amount) {
    const take = [0, 0, 0, 0, 0];
    for (let i = 4; i >= 0; i--) {
      take[i] = Math.min(this.counts[i], Math.floor(amount / this.values[i]));
      amount -= take[i] * this.values[i];
    }
    if (amount) return [-1];
    take.forEach((c, i) => (this.counts[i] -= c));
    return take;
  }
}

module.exports = { ATM };
