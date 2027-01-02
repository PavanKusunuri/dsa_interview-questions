function mctFromLeafValues(arr) {
  const stack = [Infinity];
  let total = 0;
  for (const x of arr) {
    while (stack[stack.length - 1] <= x) {
      const small = stack.pop();
      total += small * Math.min(stack[stack.length - 1], x);
    }
    stack.push(x);
  }
  while (stack.length > 2) total += stack.pop() * stack[stack.length - 1];
  return total;
}

module.exports = { mctFromLeafValues };
