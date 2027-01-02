function findMissingAndRepeatedValues(grid) {
  const count = new Array(grid.length ** 2 + 1).fill(0);
  for (const row of grid) for (const x of row) count[x]++;
  return [count.indexOf(2), count.indexOf(0, 1)];
}

module.exports = { findMissingAndRepeatedValues };
