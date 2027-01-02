function allCellsDistOrder(rows, cols, rCenter, cCenter) {
  const cells = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) cells.push([r, c]);
  const distance = ([r, c]) => Math.abs(r - rCenter) + Math.abs(c - cCenter);
  return cells.sort((a, b) => distance(a) - distance(b));
}

module.exports = { allCellsDistOrder };
