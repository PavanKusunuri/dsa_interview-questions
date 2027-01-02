function canMakeSubsequence(s, t) {
  const n = s.length;
  const right = new Array(n + 1).fill(-1);
  right[n] = t.length;
  for (let i = n - 1; i >= 0; i--) {
    if (right[i + 1] > 0) right[i] = t.lastIndexOf(s[i], right[i + 1] - 1);
  }
  let left = 0;
  for (let i = 0; i < n; i++) {
    if (right[i + 1] > left) return true;
    const found = t.indexOf(s[i], left);
    if (found < 0) return false;
    left = found + 1;
  }
  return true;
}

module.exports = { canMakeSubsequence };
