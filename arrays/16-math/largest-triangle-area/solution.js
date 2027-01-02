function largestTriangleArea(points) {
  let best = 0;
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      for (let k = j + 1; k < points.length; k++) {
        const [[ax, ay], [bx, by], [cx, cy]] = [points[i], points[j], points[k]];
        best = Math.max(best, Math.abs((bx - ax) * (cy - ay) - (cx - ax) * (by - ay)) / 2);
      }
    }
  }
  return best;
}

module.exports = { largestTriangleArea };
