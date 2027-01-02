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
function maximumTripletValue(nums) {
  const n = nums.length;
  const after = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) after[i] = Math.max(after[i + 1], nums[i]);
  const seen = [];
  let best = -Infinity;
  nums.forEach((x, j) => {
    const i = lowerBound(seen, x);
    if (i && after[j + 1] > x) best = Math.max(best, seen[i - 1] - x + after[j + 1]);
    seen.splice(i, 0, x);
  });
  return best;
}

module.exports = { maximumTripletValue };
