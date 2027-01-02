function uniquePathsIII(grid) {
  let start;
  let open = 0;
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v === 1) start = [r, c];
      if (v !== -1) open++;
    })
  );
  const walk = (r, c, left) => {
    const v = grid[r]?.[c];
    if (v === undefined || v === -1) return 0;
    if (v === 2) return left === 1 ? 1 : 0;
    grid[r][c] = -1;
    const total =
      walk(r + 1, c, left - 1) + walk(r - 1, c, left - 1) + walk(r, c + 1, left - 1) + walk(r, c - 1, left - 1);
    grid[r][c] = v;
    return total;
  };
  return walk(...start, open);
}

module.exports = { uniquePathsIII };
