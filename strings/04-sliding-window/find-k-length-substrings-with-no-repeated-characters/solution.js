function numKLenSubstrNoRepeats(s, k) {
  const last = new Map();
  let start = 0;
  let count = 0;
  for (let i = 0; i < s.length; i++) {
    start = Math.max(start, (last.get(s[i]) ?? -1) + 1);
    last.set(s[i], i);
    if (i - start + 1 >= k) count++;
  }
  return count;
}

module.exports = { numKLenSubstrNoRepeats };
