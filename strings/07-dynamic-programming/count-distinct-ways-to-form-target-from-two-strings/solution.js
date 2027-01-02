function interleaveCharacters(word1, word2, target) {
  const mod = 1000000007;
  const m = word1.length;
  const n = word2.length;
  let ways = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(1));
  for (const letter of target) {
    const next = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
    const column = new Array(n + 1).fill(0);
    for (let i = 0; i <= m; i++) {
      let row = 0;
      for (let j = 0; j <= n; j++) {
        if (i && word1[i - 1] === letter) column[j] = (column[j] + ways[i - 1][j]) % mod;
        if (j && word2[j - 1] === letter) row = (row + ways[i][j - 1]) % mod;
        next[i][j] = (column[j] + row) % mod;
      }
    }
    ways = next;
  }
  const only = (word) => {
    const count = [1, ...new Array(target.length).fill(0)];
    for (const c of word) {
      for (let k = target.length; k > 0; k--) {
        if (target[k - 1] === c) count[k] = (count[k] + count[k - 1]) % mod;
      }
    }
    return count[target.length];
  };
  return (((ways[m][n] - only(word1) - only(word2)) % mod) + mod) % mod;
}

module.exports = { interleaveCharacters };
