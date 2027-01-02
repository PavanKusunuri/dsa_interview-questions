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
function maxFixedPoints(nums) {
  const pairs = nums.map((v, i) => [i - v, v]).filter(([d]) => d >= 0);
  pairs.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const tails = [];
  for (const [, v] of pairs) tails[lowerBound(tails, v)] = v;
  return tails.length;
}

module.exports = { maxFixedPoints };
