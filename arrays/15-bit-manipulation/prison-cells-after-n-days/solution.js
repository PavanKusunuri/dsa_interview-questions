function prisonAfterNDays(cells, n) {
  for (let day = 0; day <= (n - 1) % 14; day++) {
    cells = cells.map((_, i) => (i > 0 && i < 7 && cells[i - 1] === cells[i + 1] ? 1 : 0));
  }
  return cells;
}

module.exports = { prisonAfterNDays };
