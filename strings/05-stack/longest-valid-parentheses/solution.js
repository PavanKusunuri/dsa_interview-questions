function longestValidParentheses(s) {
  const stack = [-1];
  let best = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '(') {
      stack.push(i);
      continue;
    }
    stack.pop();
    if (stack.length) best = Math.max(best, i - stack[stack.length - 1]);
    else stack.push(i);
  }
  return best;
}

module.exports = { longestValidParentheses };
