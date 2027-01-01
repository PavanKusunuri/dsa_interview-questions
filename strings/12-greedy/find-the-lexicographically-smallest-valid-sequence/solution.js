function validSequence(word1, word2) {
  const n = word1.length;
  const m = word2.length;
  const fits = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    const k = fits[i + 1];
    fits[i] = k + (k < m && word1[i] === word2[m - 1 - k] ? 1 : 0);
  }
  const result = [];
  let used = false;
  for (let i = 0; i < n && result.length < m; i++) {
    const j = result.length;
    if (word1[i] === word2[j]) result.push(i);
    else if (!used && fits[i + 1] >= m - j - 1) {
      result.push(i);
      used = true;
    }
  }
  return result.length === m ? result : [];
}

module.exports = { validSequence };
