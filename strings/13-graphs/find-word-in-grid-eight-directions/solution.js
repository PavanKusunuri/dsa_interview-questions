function searchWordGrid(grid, word) {
  const result = [];
  grid.forEach((row, r) => {
    for (let c = 0; c < row.length; c++) {
      let found = false;
      for (let dr = -1; dr <= 1 && !found; dr++) {
        for (let dc = -1; dc <= 1 && !found; dc++) {
          if (!dr && !dc) continue;
          found = [...word].every((ch, i) => grid[r + i * dr]?.[c + i * dc] === ch);
        }
      }
      if (found) result.push([r, c]);
    }
  });
  return result;
}

module.exports = { searchWordGrid };
