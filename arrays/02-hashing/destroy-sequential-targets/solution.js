function destroyTargets(nums, space) {
  const count = new Map();
  for (const x of nums) count.set(x % space, (count.get(x % space) ?? 0) + 1);
  const top = [...count.values()].reduce((a, b) => Math.max(a, b));
  return nums.reduce((best, x) => (count.get(x % space) === top && x < best ? x : best), Infinity);
}

module.exports = { destroyTargets };
