function minCost(arr, brr, k) {
  const distance = (a, b) => a.reduce((total, x, i) => total + Math.abs(x - b[i]), 0);
  const sorted = (a) => [...a].sort((x, y) => x - y);
  return Math.min(distance(arr, brr), k + distance(sorted(arr), sorted(brr)));
}

module.exports = { minCost };
