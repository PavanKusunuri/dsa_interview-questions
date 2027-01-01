function minInsertions(s) {
  const n = s.length;
  const row = new Array(n + 1).fill(0);
  for (const a of s) {
    let diagonal = 0;
    for (let j = 1; j <= n; j++) {
      const above = row[j];
      row[j] = a === s[n - j] ? diagonal + 1 : Math.max(above, row[j - 1]);
      diagonal = above;
    }
  }
  return n - row[n];
}

module.exports = { minInsertions };
