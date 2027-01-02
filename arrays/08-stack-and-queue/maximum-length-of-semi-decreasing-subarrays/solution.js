function maxSubarrayLength(nums) {
  const where = new Map();
  nums.forEach((x, i) => {
    if (!where.has(x)) where.set(x, []);
    where.get(x).push(i);
  });
  let best = 0;
  let left = Infinity;
  for (const x of [...where.keys()].sort((a, b) => b - a)) {
    const list = where.get(x);
    const last = list[list.length - 1];
    if (last > left) best = Math.max(best, last - left + 1);
    left = Math.min(left, list[0]);
  }
  return best;
}

module.exports = { maxSubarrayLength };
