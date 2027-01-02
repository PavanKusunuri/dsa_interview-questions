function lexicographicallySmallestString(s) {
  const n = s.length;
  const pairs = (a, b) => {
    const gap = Math.abs(a.charCodeAt(0) - b.charCodeAt(0));
    return gap === 1 || gap === 25;
  };
  const empty = Array.from({ length: n + 2 }, (_, i) => Array.from({ length: n + 1 }, (_, j) => i >= j));
  for (let length = 2; length <= n; length += 2) {
    for (let i = 0; i + length <= n; i++) {
      const j = i + length;
      for (let k = i + 1; k < j; k += 2) {
        if (pairs(s[i], s[k]) && empty[i + 1][k] && empty[k + 1][j]) {
          empty[i][j] = true;
          break;
        }
      }
    }
  }
  const best = new Array(n + 1).fill('');
  for (let i = n - 1; i >= 0; i--) {
    let choice = s[i] + best[i + 1];
    for (let j = i + 2; j <= n; j += 2) if (empty[i][j] && best[j] < choice) choice = best[j];
    best[i] = choice;
  }
  return best[0];
}

module.exports = { lexicographicallySmallestString };
