function longestBalanced(nums) {
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    const seen = new Set();
    let balance = 0;
    for (let j = i; j < nums.length; j++) {
      const x = nums[j];
      if (!seen.has(x)) {
        seen.add(x);
        balance += x % 2 ? 1 : -1;
      }
      if (!balance) best = Math.max(best, j - i + 1);
    }
  }
  return best;
}

module.exports = { longestBalanced };
