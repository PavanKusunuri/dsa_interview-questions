function change(amount, coins) {
  const ways = new Array(amount + 1).fill(0);
  ways[0] = 1;
  for (const coin of coins) {
    for (let value = coin; value <= amount; value++) ways[value] += ways[value - coin];
  }
  return ways[amount];
}

module.exports = { change };
