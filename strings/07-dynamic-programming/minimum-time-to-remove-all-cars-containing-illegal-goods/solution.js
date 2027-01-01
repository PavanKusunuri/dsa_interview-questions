function minimumTime(s) {
  const n = s.length;
  let left = 0;
  let best = n;
  for (let i = 0; i < n; i++) {
    if (s[i] === '1') left = Math.min(left + 2, i + 1);
    best = Math.min(best, left + n - 1 - i);
  }
  return best;
}

module.exports = { minimumTime };
