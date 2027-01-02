function deleteGreatestValue(grid) {
  const rows = grid.map((row) => [...row].sort((a, b) => a - b));
  return rows[0].reduce((total, _, c) => total + Math.max(...rows.map((row) => row[c])), 0);
}

module.exports = { deleteGreatestValue };
