function findMatrix(nums) {
  const rows = [];
  const seen = new Map();
  for (const x of nums) {
    const c = seen.get(x) ?? 0;
    if (c === rows.length) rows.push([]);
    rows[c].push(x);
    seen.set(x, c + 1);
  }
  return rows;
}

module.exports = { findMatrix };
