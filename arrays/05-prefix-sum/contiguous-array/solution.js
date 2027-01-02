function findMaxLength(nums) {
  const first = new Map([[0, -1]]);
  let balance = 0;
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    balance += nums[i] ? 1 : -1;
    if (!first.has(balance)) first.set(balance, i);
    best = Math.max(best, i - first.get(balance));
  }
  return best;
}

module.exports = { findMaxLength };
