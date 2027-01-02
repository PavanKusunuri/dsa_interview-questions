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
function minOperations(nums, k, queries) {
  const n = nums.length;
  const parts = nums.map((x) => Math.floor(x / k));
  const values = [...new Set(parts)].sort((a, b) => a - b);
  let order = parts.map((v) => lowerBound(values, v));
  const levels = [];
  const height = Math.max(1, (values.length - 1).toString(2).length);
  for (let bit = height - 1; bit >= 0; bit--) {
    const zeros = [0];
    const sums = [0];
    const low = [];
    const high = [];
    for (const r of order) {
      const isLow = !((r >> bit) & 1);
      zeros.push(zeros[zeros.length - 1] + (isLow ? 1 : 0));
      sums.push(sums[sums.length - 1] + (isLow ? values[r] : 0));
      (isLow ? low : high).push(r);
    }
    levels.push([bit, zeros, sums]);
    order = [...low, ...high];
  }
  const total = [0];
  for (const v of parts) total.push(total[total.length - 1] + v);
  const breaks = [0];
  for (let i = 1; i < n; i++) breaks.push(breaks[i - 1] + (nums[i] % k !== nums[i - 1] % k ? 1 : 0));
  return queries.map(([left, right]) => {
    if (breaks[right] !== breaks[left]) return -1;
    let lo = left;
    let hi = right + 1;
    let want = (hi - lo) >> 1;
    let below = 0;
    let belowSum = 0;
    let found = 0;
    for (const [bit, zeros, sums] of levels) {
      const zl = zeros[lo];
      const zr = zeros[hi];
      if (want < zr - zl) [lo, hi] = [zl, zr];
      else {
        want -= zr - zl;
        below += zr - zl;
        belowSum += sums[hi] - sums[lo];
        found |= 1 << bit;
        [lo, hi] = [zeros[n] + lo - zl, zeros[n] + hi - zr];
      }
    }
    const median = values[found];
    const above = right - left + 1 - below;
    const aboveSum = total[right + 1] - total[left] - belowSum;
    return median * below - belowSum + aboveSum - median * above;
  });
}

module.exports = { minOperations };
