function findTheString(lcp) {
  const n = lcp.length;
  const word = new Array(n).fill('');
  let letter = 0;
  for (let i = 0; i < n; i++) {
    if (word[i]) continue;
    if (letter === 26) return '';
    for (let j = i; j < n; j++) if (lcp[i][j]) word[j] = String.fromCharCode(97 + letter);
    if (!word[i]) return '';
    letter++;
  }
  for (let i = n - 1; i >= 0; i--) {
    for (let j = n - 1; j >= 0; j--) {
      let expected = 0;
      if (word[i] === word[j]) expected = 1 + (i + 1 < n && j + 1 < n ? lcp[i + 1][j + 1] : 0);
      if (lcp[i][j] !== expected) return '';
    }
  }
  return word.join('');
}

module.exports = { findTheString };
