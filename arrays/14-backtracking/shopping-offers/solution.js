function shoppingOffers(price, special, needs) {
  const memo = new Map();
  const cost = (left) => {
    const key = left.join();
    if (memo.has(key)) return memo.get(key);
    let best = left.reduce((sum, k, i) => sum + k * price[i], 0);
    for (const offer of special) {
      const rest = left.map((k, i) => k - offer[i]);
      const total = offer[left.length];
      if (total < best && rest.every((k) => k >= 0)) best = Math.min(best, total + cost(rest));
    }
    memo.set(key, best);
    return best;
  };
  return cost(needs);
}

module.exports = { shoppingOffers };
