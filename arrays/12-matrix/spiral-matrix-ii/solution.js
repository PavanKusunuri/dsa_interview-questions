function generateMatrix(n) {
  const grid = Array.from({ length: n }, () => new Array(n).fill(0));
  let [r, c, dr, dc] = [0, 0, 0, 1];
  for (let value = 1; value <= n * n; value++) {
    grid[r][c] = value;
    if (grid[r + dr]?.[c + dc] !== 0) [dr, dc] = [dc, -dr];
    r += dr;
    c += dc;
  }
  return grid;
}

module.exports = { generateMatrix };
