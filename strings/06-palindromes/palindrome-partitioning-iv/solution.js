function checkPartitioning(s) {
  const n = s.length;
  const pal = Array.from({ length: n }, () => new Array(n).fill(false));
  for (let i = n - 1; i >= 0; i--) {
    for (let j = i; j < n; j++) pal[i][j] = s[i] === s[j] && (j - i < 2 || pal[i + 1][j - 1]);
  }
  for (let i = 1; i < n - 1; i++) {
    for (let j = i + 1; j < n; j++) {
      if (pal[0][i - 1] && pal[i][j - 1] && pal[j][n - 1]) return true;
    }
  }
  return false;
}

module.exports = { checkPartitioning };
