function minimumDeleteSum(s1, s2) {
  const row = new Array(s2.length + 1).fill(0);
  for (const a of s1) {
    let diagonal = 0;
    for (let j = 1; j <= s2.length; j++) {
      const above = row[j];
      row[j] = a === s2[j - 1] ? diagonal + a.charCodeAt(0) : Math.max(above, row[j - 1]);
      diagonal = above;
    }
  }
  const total = [...(s1 + s2)].reduce((sum, c) => sum + c.charCodeAt(0), 0);
  return total - 2 * row[s2.length];
}

module.exports = { minimumDeleteSum };
