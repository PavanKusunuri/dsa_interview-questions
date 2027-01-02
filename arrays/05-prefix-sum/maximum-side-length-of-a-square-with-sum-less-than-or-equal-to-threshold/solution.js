function maxSideLength(mat, threshold) {
  const rows = mat.length;
  const cols = mat[0].length;
  const p = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  let side = 0;
  for (let r = 1; r <= rows; r++) {
    for (let c = 1; c <= cols; c++) {
      p[r][c] = mat[r - 1][c - 1] + p[r - 1][c] + p[r][c - 1] - p[r - 1][c - 1];
      const k = side + 1;
      if (r >= k && c >= k && p[r][c] - p[r - k][c] - p[r][c - k] + p[r - k][c - k] <= threshold) side = k;
    }
  }
  return side;
}

module.exports = { maxSideLength };
