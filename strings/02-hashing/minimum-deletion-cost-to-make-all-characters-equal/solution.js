function minCostEqualCharacters(s, cost) {
  const total = new Map();
  let all = 0;
  for (let i = 0; i < s.length; i++) {
    total.set(s[i], (total.get(s[i]) ?? 0) + cost[i]);
    all += cost[i];
  }
  return all - Math.max(...total.values());
}

module.exports = { minCostEqualCharacters };
