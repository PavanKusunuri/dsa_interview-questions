function findPermutation(s) {
  const result = [];
  const stack = [];
  for (let i = 1; i <= s.length + 1; i++) {
    stack.push(i);
    if (i > s.length || s[i - 1] === 'I') while (stack.length) result.push(stack.pop());
  }
  return result;
}

module.exports = { findPermutation };
