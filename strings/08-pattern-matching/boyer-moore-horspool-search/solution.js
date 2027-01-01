function horspool(text, pattern) {
  const m = pattern.length;
  if (m === 0) return 0;
  const shift = new Map();
  for (let i = 0; i < m - 1; i++) shift.set(pattern[i], m - 1 - i);
  for (let i = 0; i + m <= text.length; i += shift.get(text[i + m - 1]) ?? m) {
    if (text.startsWith(pattern, i)) return i;
  }
  return -1;
}

module.exports = { horspool };
