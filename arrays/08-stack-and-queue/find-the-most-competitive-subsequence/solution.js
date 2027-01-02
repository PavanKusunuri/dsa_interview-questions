function mostCompetitive(nums, k) {
  const stack = [];
  nums.forEach((x, i) => {
    while (stack.length && stack[stack.length - 1] > x && stack.length + nums.length - i > k) stack.pop();
    if (stack.length < k) stack.push(x);
  });
  return stack;
}

module.exports = { mostCompetitive };
