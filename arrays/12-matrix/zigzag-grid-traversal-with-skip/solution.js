function zigzagTraversal(grid) {
  return grid.flatMap((row, r) => (r % 2 ? [...row].reverse() : row)).filter((_, i) => i % 2 === 0);
}

module.exports = { zigzagTraversal };
