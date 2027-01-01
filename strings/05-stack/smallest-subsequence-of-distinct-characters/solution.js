function smallestSubsequence(s) {
  const last = new Map([...s].map((c, i) => [c, i]));
  const stack = [];
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (stack.includes(c)) continue;
    while (stack.length && stack[stack.length - 1] > c && last.get(stack[stack.length - 1]) > i) {
      stack.pop();
    }
    stack.push(c);
  }
  return stack.join('');
}

module.exports = { smallestSubsequence };
