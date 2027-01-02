function findMaximums(nums) {
  const n = nums.length;
  const result = new Array(n).fill(0);
  const stack = [];
  for (let i = 0; i <= n; i++) {
    const x = i < n ? nums[i] : -Infinity;
    while (stack.length && nums[stack[stack.length - 1]] >= x) {
      const j = stack.pop();
      const width = i - (stack.length ? stack[stack.length - 1] : -1) - 1;
      result[width - 1] = Math.max(result[width - 1], nums[j]);
    }
    stack.push(i);
  }
  for (let i = n - 2; i >= 0; i--) result[i] = Math.max(result[i], result[i + 1]);
  return result;
}

module.exports = { findMaximums };
