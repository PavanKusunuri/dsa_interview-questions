function minimumTotal(triangle) {
  let best = [...triangle[triangle.length - 1]];
  for (let r = triangle.length - 2; r >= 0; r--) {
    best = triangle[r].map((x, i) => x + Math.min(best[i], best[i + 1]));
  }
  return best[0];
}

module.exports = { minimumTotal };
