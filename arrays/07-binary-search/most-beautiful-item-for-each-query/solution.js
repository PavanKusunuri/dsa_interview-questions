// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function maximumBeauty(items, queries) {
  const s = [...items].sort((a, b) => a[0] - b[0]);
  const prices = s.map((item) => item[0]);
  const best = [0];
  for (const [, beauty] of s) best.push(Math.max(best[best.length - 1], beauty));
  return queries.map((q) => best[upperBound(prices, q)]);
}

module.exports = { maximumBeauty };
