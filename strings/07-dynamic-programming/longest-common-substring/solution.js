function longestCommonSubstring(a, b) {
  const row = new Array(b.length + 1).fill(0);
  let best = 0;
  for (const x of a) {
    for (let j = b.length; j > 0; j--) {
      row[j] = x === b[j - 1] ? row[j - 1] + 1 : 0;
      best = Math.max(best, row[j]);
    }
  }
  return best;
}

module.exports = { longestCommonSubstring };
