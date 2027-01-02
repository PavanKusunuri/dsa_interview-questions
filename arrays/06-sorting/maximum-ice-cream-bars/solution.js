function maxIceCream(costs, coins) {
  const count = new Array(costs.reduce((a, b) => Math.max(a, b), 0) + 1).fill(0);
  for (const c of costs) count[c]++;
  let bought = 0;
  for (let price = 1; price < count.length; price++) {
    const take = Math.min(count[price], Math.floor(coins / price));
    bought += take;
    coins -= take * price;
  }
  return bought;
}

module.exports = { maxIceCream };
