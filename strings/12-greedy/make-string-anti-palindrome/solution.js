function makeAntiPalindrome(s) {
  const t = [...s].sort();
  const n = t.length;
  const m = n >> 1;
  if (t[m] === t[m - 1]) {
    let other = m;
    while (other < n && t[other] === t[m - 1]) other++;
    for (let i = m; i < n && t[i] === t[n - 1 - i]; i++, other++) {
      if (other >= n) return '-1';
      [t[i], t[other]] = [t[other], t[i]];
    }
  }
  return t.join('');
}

module.exports = { makeAntiPalindrome };
