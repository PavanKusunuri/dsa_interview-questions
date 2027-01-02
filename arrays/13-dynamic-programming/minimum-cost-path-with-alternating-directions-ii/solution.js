function minCost(m, n, waitCost) {
  const row = new Array(n).fill(Infinity);
  for (let i = 0; i < m; i++) {
    for (let j = 0; j < n; j++) {
      const enter = (i + 1) * (j + 1);
      if (i === 0 && j === 0) row[j] = enter;
      else row[j] = Math.min(row[j], j ? row[j - 1] : Infinity) + enter + waitCost[i][j];
    }
  }
  return row[n - 1] - (m * n > 1 ? waitCost[m - 1][n - 1] : 0);
}

module.exports = { minCost };
