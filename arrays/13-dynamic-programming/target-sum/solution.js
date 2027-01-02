function findTargetSumWays(nums, target) {
  let ways = new Map([[0, 1]]);
  for (const x of nums) {
    const after = new Map();
    for (const [total, count] of ways) {
      for (const next of [total + x, total - x]) after.set(next, (after.get(next) ?? 0) + count);
    }
    ways = after;
  }
  return ways.get(target) ?? 0;
}

module.exports = { findTargetSumWays };
