function removeSubstring(s, k) {
  const stack = [];
  for (const c of s) {
    let top = stack[stack.length - 1];
    if (top && top[0] === c) top[1]++;
    else stack.push((top = [c, 1]));
    if (c === ')' && top[1] === k && stack.length > 1 && stack[stack.length - 2][1] >= k) {
      stack.pop();
      top = stack[stack.length - 1];
      top[1] -= k;
      if (!top[1]) stack.pop();
    }
  }
  return stack.map(([c, n]) => c.repeat(n)).join('');
}

module.exports = { removeSubstring };
