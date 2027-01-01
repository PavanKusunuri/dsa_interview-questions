function removeDuplicateLetters(s) {
  const last = {};
  [...s].forEach((c, i) => (last[c] = i));
  const stack = [];
  const used = new Set();
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (used.has(c)) continue;
    while (stack.length && stack[stack.length - 1] > c && last[stack[stack.length - 1]] > i) {
      used.delete(stack.pop());
    }
    stack.push(c);
    used.add(c);
  }
  return stack.join('');
}

module.exports = { removeDuplicateLetters };
