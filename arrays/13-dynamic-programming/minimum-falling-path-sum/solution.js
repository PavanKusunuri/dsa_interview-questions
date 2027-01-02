function minFallingPathSum(matrix) {
  let best = matrix[0];
  for (let r = 1; r < matrix.length; r++) {
    best = matrix[r].map((x, c) => x + Math.min(...best.slice(Math.max(c - 1, 0), c + 2)));
  }
  return Math.min(...best);
}

module.exports = { minFallingPathSum };
