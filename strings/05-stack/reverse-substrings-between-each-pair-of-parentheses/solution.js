function reverseParentheses(s) {
  const stack = [[]];
  for (const c of s) {
    if (c === '(') stack.push([]);
    else if (c === ')') {
      const inner = stack.pop().reverse();
      for (const x of inner) stack[stack.length - 1].push(x);
    } else stack[stack.length - 1].push(c);
  }
  return stack[0].join('');
}

module.exports = { reverseParentheses };
