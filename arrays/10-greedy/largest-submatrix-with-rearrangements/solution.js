function largestSubmatrix(matrix) {
  let heights = new Array(matrix[0].length).fill(0);
  let best = 0;
  for (const row of matrix) {
    heights = heights.map((h, c) => (row[c] ? h + 1 : 0));
    [...heights].sort((a, b) => b - a).forEach((h, i) => (best = Math.max(best, h * (i + 1))));
  }
  return best;
}

module.exports = { largestSubmatrix };
