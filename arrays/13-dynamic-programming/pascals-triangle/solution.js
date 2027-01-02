function generate(numRows) {
  const rows = [[1]];
  while (rows.length < numRows) {
    const previous = rows[rows.length - 1];
    rows.push(Array.from({ length: previous.length + 1 }, (_, i) => (previous[i - 1] ?? 0) + (previous[i] ?? 0)));
  }
  return rows;
}

module.exports = { generate };
