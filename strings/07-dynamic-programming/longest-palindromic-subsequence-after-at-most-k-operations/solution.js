function longestPalindromicSubsequence(s, k) {
  const n = s.length;
  const zero = new Array(k + 1).fill(0);
  let below = Array.from({ length: n + 1 }, () => zero);
  for (let i = n - 1; i >= 0; i--) {
    const row = Array.from({ length: n + 1 }, () => zero);
    row[i] = new Array(k + 1).fill(1);
    for (let j = i + 1; j < n; j++) {
      const gap = Math.abs(s.charCodeAt(i) - s.charCodeAt(j));
      const cost = Math.min(gap, 26 - gap);
      const cell = below[j].map((v, b) => Math.max(v, row[j - 1][b]));
      const inner = j - 1 >= i + 1 ? below[j - 1] : zero;
      for (let b = cost; b <= k; b++) cell[b] = Math.max(cell[b], inner[b - cost] + 2);
      row[j] = cell;
    }
    below = row;
  }
  return below[n - 1][k];
}

module.exports = { longestPalindromicSubsequence };
