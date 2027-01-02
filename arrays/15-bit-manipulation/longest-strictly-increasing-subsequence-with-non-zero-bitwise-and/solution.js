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
function longestSubsequence(nums) {
  let best = 0;
  for (let bit = 0; bit < 30; bit++) {
    const tails = [];
    for (const x of nums) if ((x >> bit) & 1) tails[lowerBound(tails, x)] = x;
    best = Math.max(best, tails.length);
  }
  return best;
}

module.exports = { longestSubsequence };
