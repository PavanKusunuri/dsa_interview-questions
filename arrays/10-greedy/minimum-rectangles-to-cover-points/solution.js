function minRectanglesToCoverPoints(points, w) {
  let count = 0;
  let edge = -1;
  for (const x of points.map((p) => p[0]).sort((a, b) => a - b)) {
    if (x > edge) {
      count++;
      edge = x + w;
    }
  }
  return count;
}

module.exports = { minRectanglesToCoverPoints };
