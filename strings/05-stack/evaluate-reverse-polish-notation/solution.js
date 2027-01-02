function evalRPN(tokens) {
  const ops = {
    '+': (a, b) => a + b,
    '-': (a, b) => a - b,
    '*': (a, b) => a * b,
    '/': (a, b) => Math.trunc(a / b),
  };
  const stack = [];
  for (const token of tokens) {
    if (token in ops) {
      const b = stack.pop();
      stack.push(ops[token](stack.pop(), b));
    } else stack.push(Number(token));
  }
  return stack[0];
}

module.exports = { evalRPN };
