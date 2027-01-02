function getSum(nums) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const size = 2 * nums.length + 1;
  const padded = new Array(size).fill(0);
  nums.forEach((x, i) => (padded[2 * i + 1] = x));
  const radius = new Array(size).fill(0);
  let centre = 0;
  let right = 0;
  let best = 0;
  for (let i = 0; i < size; i++) {
    let r = i < right ? Math.min(right - i, radius[2 * centre - i]) : 0;
    while (r < i && i + r + 1 < size && padded[i - r - 1] === padded[i + r + 1]) r++;
    radius[i] = r;
    if (i + r > right) {
      centre = i;
      right = i + r;
    }
    const start = (i - r) >> 1;
    best = Math.max(best, prefix[start + r] - prefix[start]);
  }
  return best;
}

module.exports = { getSum };
