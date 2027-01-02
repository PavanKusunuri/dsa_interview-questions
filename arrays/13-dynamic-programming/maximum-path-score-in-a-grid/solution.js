function maxPathScore(grid, k) {
  const m = grid.length;
  const n = grid[0].length;
  const width = Math.min(k, m + n) + 1;
  const row = Array.from({ length: n }, () => new Array(width).fill(-Infinity));
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const v = grid[i][j];
      const cost = v ? 1 : 0;
      const best = new Array(width).fill(-Infinity);
      for (let c = cost; c < width; c++) {
        if (i === 0 && j === 0) best[c] = c === cost ? v : -Infinity;
        else best[c] = Math.max(row[j][c - cost], j ? row[j - 1][c - cost] : -Infinity) + v;
      }
      row[j] = best;
    }
  }
  const answer = Math.max(...row[n - 1]);
  return answer > -Infinity ? answer : -1;
}

module.exports = { maxPathScore };
