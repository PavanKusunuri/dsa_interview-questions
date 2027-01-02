function countSubIslands(grid1, grid2) {
  const seen = grid2.map((row) => row.map(() => false));
  let count = 0;
  for (let r = 0; r < grid2.length; r++) {
    for (let c = 0; c < grid2[0].length; c++) {
      if (!grid2[r][c] || seen[r][c]) continue;
      seen[r][c] = true;
      const stack = [[r, c]];
      let inside = true;
      while (stack.length) {
        const [i, j] = stack.pop();
        if (!grid1[i][j]) inside = false;
        for (const [x, y] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) {
          if (grid2[x]?.[y] && !seen[x][y]) {
            seen[x][y] = true;
            stack.push([x, y]);
          }
        }
      }
      if (inside) count++;
    }
  }
  return count;
}

module.exports = { countSubIslands };
