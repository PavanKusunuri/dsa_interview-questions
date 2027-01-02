function maximumValueSum(nums, k, edges) {
  let total = 0;
  let flipped = 0;
  let closest = Infinity;
  for (const x of nums) {
    const y = x ^ k;
    total += Math.max(x, y);
    if (y > x) flipped++;
    closest = Math.min(closest, Math.abs(x - y));
  }
  return flipped % 2 ? total - closest : total;
}

module.exports = { maximumValueSum };
