function minOperations(nums) {
  const stack = [];
  let operations = 0;
  for (const x of nums) {
    while (stack.length && stack[stack.length - 1] > x) stack.pop();
    if (x && (!stack.length || stack[stack.length - 1] < x)) {
      stack.push(x);
      operations++;
    }
  }
  return operations;
}

module.exports = { minOperations };
