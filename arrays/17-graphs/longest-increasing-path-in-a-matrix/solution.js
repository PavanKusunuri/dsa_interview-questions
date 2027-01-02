function longestIncreasingPath(matrix) {
  const rows = matrix.length;
  const cols = matrix[0].length;
  const memo = new Array(rows * cols).fill(0);
  const length = (r, c) => {
    const key = r * cols + c;
    if (memo[key]) return memo[key];
    let best = 1;
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (matrix[i]?.[j] > matrix[r][c]) best = Math.max(best, 1 + length(i, j));
    }
    return (memo[key] = best);
  };
  let best = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) best = Math.max(best, length(r, c));
  return best;
}

module.exports = { longestIncreasingPath };
