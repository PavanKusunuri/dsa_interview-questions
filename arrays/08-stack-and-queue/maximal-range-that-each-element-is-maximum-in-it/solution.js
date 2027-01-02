function maximumLengthOfRanges(nums) {
  const result = new Array(nums.length).fill(0);
  const stack = [];
  for (let i = 0; i <= nums.length; i++) {
    const x = i < nums.length ? nums[i] : Infinity;
    while (stack.length && nums[stack[stack.length - 1]] < x) {
      const j = stack.pop();
      result[j] = i - (stack.length ? stack[stack.length - 1] : -1) - 1;
    }
    stack.push(i);
  }
  return result;
}

module.exports = { maximumLengthOfRanges };
