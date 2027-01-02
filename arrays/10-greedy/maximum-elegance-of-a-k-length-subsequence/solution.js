function findMaximumElegance(items, k) {
  const ranked = [...items].sort((a, b) => b[0] - a[0]);
  const seen = new Set();
  const spare = [];
  let total = 0;
  for (const [profit, category] of ranked.slice(0, k)) {
    total += profit;
    if (seen.has(category)) spare.push(profit);
    seen.add(category);
  }
  let best = total + seen.size ** 2;
  for (const [profit, category] of ranked.slice(k)) {
    if (seen.has(category) || !spare.length) continue;
    total += profit - spare.pop();
    seen.add(category);
    best = Math.max(best, total + seen.size ** 2);
  }
  return best;
}

module.exports = { findMaximumElegance };
