function minLengthAfterRemovals(nums) {
  const count = new Map();
  let most = 0;
  for (const x of nums) {
    count.set(x, (count.get(x) ?? 0) + 1);
    most = Math.max(most, count.get(x));
  }
  return Math.max(2 * most - nums.length, nums.length % 2);
}

module.exports = { minLengthAfterRemovals };
