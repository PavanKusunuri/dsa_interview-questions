function maxEqualRowsAfterFlips(matrix) {
  const count = new Map();
  let best = 0;
  for (const row of matrix) {
    const key = row.map((v) => v ^ row[0]).join('');
    count.set(key, (count.get(key) ?? 0) + 1);
    best = Math.max(best, count.get(key));
  }
  return best;
}

module.exports = { maxEqualRowsAfterFlips };
