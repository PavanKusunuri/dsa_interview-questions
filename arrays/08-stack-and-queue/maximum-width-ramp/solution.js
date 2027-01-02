function maxWidthRamp(nums) {
  const stack = [];
  nums.forEach((x, i) => {
    if (!stack.length || x < nums[stack[stack.length - 1]]) stack.push(i);
  });
  let best = 0;
  for (let j = nums.length - 1; j >= 0; j--) {
    while (stack.length && nums[stack[stack.length - 1]] <= nums[j]) best = Math.max(best, j - stack.pop());
  }
  return best;
}

module.exports = { maxWidthRamp };
