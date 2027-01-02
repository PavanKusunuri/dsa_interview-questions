function coinChange(coins, amount) {
  const best = new Array(amount + 1).fill(Infinity);
  best[0] = 0;
  for (let value = 1; value <= amount; value++) {
    for (const coin of coins) if (coin <= value) best[value] = Math.min(best[value], best[value - coin] + 1);
  }
  return best[amount] === Infinity ? -1 : best[amount];
}

module.exports = { coinChange };
