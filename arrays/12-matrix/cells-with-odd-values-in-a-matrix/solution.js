function oddCells(m, n, indices) {
  const rows = new Array(m).fill(0);
  const cols = new Array(n).fill(0);
  for (const [r, c] of indices) {
    rows[r] ^= 1;
    cols[c] ^= 1;
  }
  const a = rows.filter(Boolean).length;
  const b = cols.filter(Boolean).length;
  return a * (n - b) + (m - a) * b;
}

module.exports = { oddCells };
