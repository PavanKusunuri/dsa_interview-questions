function findCoins(numWays) {
  const ways = [1, ...new Array(numWays.length).fill(0)];
  const coins = [];
  for (let amount = 1; amount <= numWays.length; amount++) {
    const wanted = numWays[amount - 1];
    if (wanted - ways[amount] === 1) {
      coins.push(amount);
      for (let i = amount; i < ways.length; i++) ways[i] += ways[i - amount];
    }
    if (ways[amount] !== wanted) return [];
  }
  return coins;
}

module.exports = { findCoins };
