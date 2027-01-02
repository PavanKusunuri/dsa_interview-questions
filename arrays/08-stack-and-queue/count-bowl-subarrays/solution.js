function bowlSubarrays(nums) {
  const stack = [];
  let count = 0;
  nums.forEach((x, r) => {
    while (stack.length && nums[stack[stack.length - 1]] < x) if (r - stack.pop() >= 2) count++;
    if (stack.length && r - stack[stack.length - 1] >= 2) count++;
    stack.push(r);
  });
  return count;
}

module.exports = { bowlSubarrays };
