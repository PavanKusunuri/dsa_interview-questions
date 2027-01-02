function mergeAdjacent(nums) {
  const stack = [];
  for (let x of nums) {
    while (stack.length && stack[stack.length - 1] === x) x += stack.pop();
    stack.push(x);
  }
  return stack;
}

module.exports = { mergeAdjacent };
