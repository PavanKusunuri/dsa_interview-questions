function restoreMatrix(rowSum, colSum) {
  const rows = [...rowSum];
  const cols = [...colSum];
  const result = rows.map(() => new Array(cols.length).fill(0));
  let r = 0;
  let c = 0;
  while (r < rows.length && c < cols.length) {
    const value = Math.min(rows[r], cols[c]);
    result[r][c] = value;
    rows[r] -= value;
    cols[c] -= value;
    if (rows[r]) c++;
    else r++;
  }
  return result;
}

module.exports = { restoreMatrix };
