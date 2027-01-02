// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function maxCapacity(costs, capacity, budget) {
  const machines = costs.map((c, i) => [c, capacity[i]]).sort((a, b) => a[0] - b[0]);
  const prices = machines.map((m) => m[0]);
  const top = [0];
  for (const [, v] of machines) top.push(Math.max(top[top.length - 1], v));
  let best = 0;
  machines.forEach(([cost, value], i) => {
    if (cost < budget) best = Math.max(best, value + top[Math.min(i, lowerBound(prices, budget - cost))]);
  });
  return best;
}

module.exports = { maxCapacity };
