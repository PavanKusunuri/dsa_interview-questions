function maximumWealth(accounts) {
  return Math.max(...accounts.map((row) => row.reduce((a, b) => a + b, 0)));
}

module.exports = { maximumWealth };
