function findXSum(nums, k, x) {
  const result = [];
  for (let i = 0; i + k <= nums.length; i++) {
    const count = new Map();
    for (const v of nums.slice(i, i + k)) count.set(v, (count.get(v) ?? 0) + 1);
    const ranked = [...count].sort((a, b) => b[1] - a[1] || b[0] - a[0]);
    result.push(ranked.slice(0, x).reduce((total, [v, c]) => total + v * c, 0));
  }
  return result;
}

module.exports = { findXSum };
