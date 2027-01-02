function validSubarrays(nums) {
  const stack = [];
  let total = 0;
  for (const x of nums) {
    while (stack.length && stack[stack.length - 1] > x) stack.pop();
    stack.push(x);
    total += stack.length;
  }
  return total;
}

module.exports = { validSubarrays };
