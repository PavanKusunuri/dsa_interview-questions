function matrixBlockSum(mat, k) {
  const rows = mat.length;
  const cols = mat[0].length;
  const p = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) p[r + 1][c + 1] = mat[r][c] + p[r][c + 1] + p[r + 1][c] - p[r][c];
  }
  return mat.map((row, r) =>
    row.map((_, c) => {
      const [top, bottom] = [Math.max(r - k, 0), Math.min(r + k + 1, rows)];
      const [left, right] = [Math.max(c - k, 0), Math.min(c + k + 1, cols)];
      return p[bottom][right] - p[top][right] - p[bottom][left] + p[top][left];
    })
  );
}

module.exports = { matrixBlockSum };
