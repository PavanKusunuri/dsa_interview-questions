function uniquePaths(grid) {
  const MOD = 1000000007;
  const m = grid.length;
  const n = grid[0].length;
  const fromAbove = new Array(n).fill(0);
  for (let i = 0; i < m; i++) {
    let fromLeft = 0;
    for (let j = 0; j < n; j++) {
      const down = fromAbove[j];
      if (i === m - 1 && j === n - 1) return (fromLeft + down) % MOD;
      let rightOut = 1;
      let downOut = 1;
      if (i || j) {
        if (grid[i][j]) [rightOut, downOut] = [down, fromLeft];
        else rightOut = downOut = (fromLeft + down) % MOD;
      }
      fromLeft = rightOut;
      fromAbove[j] = downOut;
    }
  }
}

module.exports = { uniquePaths };
