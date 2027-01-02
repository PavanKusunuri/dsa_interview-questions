function maxIncreasingCells(mat) {
  const groups = new Map();
  mat.forEach((row, r) =>
    row.forEach((v, c) => {
      if (!groups.has(v)) groups.set(v, []);
      groups.get(v).push([r, c]);
    }),
  );
  const rows = new Array(mat.length).fill(0);
  const cols = new Array(mat[0].length).fill(0);
  for (const v of [...groups.keys()].sort((a, b) => a - b)) {
    const cells = groups.get(v);
    const lengths = cells.map(([r, c]) => Math.max(rows[r], cols[c]) + 1);
    cells.forEach(([r, c], i) => {
      rows[r] = Math.max(rows[r], lengths[i]);
      cols[c] = Math.max(cols[c], lengths[i]);
    });
  }
  return rows.reduce((a, b) => Math.max(a, b));
}

module.exports = { maxIncreasingCells };
