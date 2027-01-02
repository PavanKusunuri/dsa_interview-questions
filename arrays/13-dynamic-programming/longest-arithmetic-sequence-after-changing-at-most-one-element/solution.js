function longestArithmetic(nums) {
  const n = nums.length;
  const left = new Array(n).fill(1);
  const right = new Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    left[i] = i > 1 && nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2] ? left[i - 1] + 1 : 2;
  }
  for (let i = n - 2; i >= 0; i--) {
    right[i] = i < n - 2 && nums[i + 1] - nums[i] === nums[i + 2] - nums[i + 1] ? right[i + 1] + 1 : 2;
  }
  let best = left.reduce((a, b) => Math.max(a, b));
  for (let i = 0; i < n; i++) {
    if (i) best = Math.max(best, left[i - 1] + 1);
    if (i < n - 1) best = Math.max(best, right[i + 1] + 1);
    if (i === 0 || i === n - 1 || (nums[i + 1] - nums[i - 1]) % 2) continue;
    const d = (nums[i + 1] - nums[i - 1]) / 2;
    const before = i > 1 && nums[i - 1] - nums[i - 2] === d ? left[i - 1] : 1;
    const after = i < n - 2 && nums[i + 2] - nums[i + 1] === d ? right[i + 1] : 1;
    best = Math.max(best, before + 1 + after);
  }
  return Math.min(best, n);
}

module.exports = { longestArithmetic };
