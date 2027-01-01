function minimumScore(s, t) {
  const m = t.length;
  const suffix = new Array(m).fill(-1);
  for (let i = s.length - 1, j = m - 1; i >= 0 && j >= 0; i--) {
    if (s[i] === t[j]) suffix[j--] = i;
  }
  let k = 0;
  while (k < m && suffix[k] < 0) k++;
  let best = k;
  let i = 0;
  for (let j = 0; j < m; j++, i++) {
    while (i < s.length && s[i] !== t[j]) i++;
    if (i === s.length) break;
    k = Math.max(k, j + 1);
    while (k < m && suffix[k] <= i) k++;
    best = Math.min(best, k - j - 1);
  }
  return best;
}

module.exports = { minimumScore };
