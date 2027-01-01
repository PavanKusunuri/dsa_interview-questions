function parseTernary(expression) {
  const stack = [];
  for (let i = expression.length - 1; i >= 0; i--) {
    const c = expression[i];
    if (stack[stack.length - 1] === '?') {
      stack.pop();
      const first = stack.pop();
      stack.pop();
      const second = stack.pop();
      stack.push(c === 'T' ? first : second);
    } else stack.push(c);
  }
  return stack[0];
}

module.exports = { parseTernary };
