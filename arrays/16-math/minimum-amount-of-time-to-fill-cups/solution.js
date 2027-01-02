function fillCups(amount) {
  return Math.max(...amount, Math.ceil(amount.reduce((a, b) => a + b, 0) / 2));
}

module.exports = { fillCups };
