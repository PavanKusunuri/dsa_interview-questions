function palindromeRadiiLongest(s) {
  const t = ['^', '#', ...[...s].flatMap((c) => [c, '#']), '$'];
  if (s.length === 0) return 0;
  const radius = new Array(t.length).fill(0);
  let center = 0;
  let right = 0;
  for (let i = 1; i < t.length - 1; i++) {
    if (i < right) radius[i] = Math.min(right - i, radius[2 * center - i]);
    while (t[i + radius[i] + 1] === t[i - radius[i] - 1]) radius[i]++;
    if (i + radius[i] > right) {
      center = i;
      right = i + radius[i];
    }
  }
  return Math.max(...radius);
}

module.exports = { palindromeRadiiLongest };
