function smallestSubsequence(s, k, letter, repetition) {
  const n = s.length;
  let remaining = s.split(letter).length - 1;
  const stack = [];
  let used = 0;
  for (let i = 0; i < n; i++) {
    const c = s[i];
    while (stack.length && stack[stack.length - 1] > c && stack.length - 1 + n - i >= k) {
      if (stack[stack.length - 1] === letter) {
        if (used + remaining <= repetition) break;
        used--;
      }
      stack.pop();
    }
    if (stack.length < k) {
      if (c === letter) {
        stack.push(c);
        used++;
      } else if (k - stack.length > repetition - used) stack.push(c);
    }
    if (c === letter) remaining--;
  }
  return stack.join('');
}

module.exports = { smallestSubsequence };
