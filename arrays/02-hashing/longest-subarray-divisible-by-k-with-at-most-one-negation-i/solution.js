function longestSubarray(nums, k) {
  const mod = (x) => ((x % k) + k) % k;
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    const doubled = new Set([0]);
    let total = 0;
    for (let j = i; j < nums.length; j++) {
      total += nums[j];
      doubled.add(mod(2 * nums[j]));
      if (doubled.has(mod(total))) best = Math.max(best, j - i + 1);
    }
  }
  return best;
}

module.exports = { longestSubarray };
