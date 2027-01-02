function validSubarraySize(nums, threshold) {
  const stack = [];
  for (let i = 0; i <= nums.length; i++) {
    const x = i < nums.length ? nums[i] : 0;
    while (stack.length && nums[stack[stack.length - 1]] >= x) {
      const value = nums[stack.pop()];
      const width = i - (stack.length ? stack[stack.length - 1] + 1 : 0);
      if (value * width > threshold) return width;
    }
    stack.push(i);
  }
  return -1;
}

module.exports = { validSubarraySize };
