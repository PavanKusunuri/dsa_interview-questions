function longestRepeatingSubsequence(s) {
  const row = new Array(s.length + 1).fill(0);
  for (let i = 0; i < s.length; i++) {
    let diagonal = 0;
    for (let j = 0; j < s.length; j++) {
      const above = row[j + 1];
      row[j + 1] = s[i] === s[j] && i !== j ? diagonal + 1 : Math.max(above, row[j]);
      diagonal = above;
    }
  }
  return row[s.length];
}

module.exports = { longestRepeatingSubsequence };
