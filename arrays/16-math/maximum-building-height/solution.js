function maxBuilding(n, restrictions) {
  const points = [[1, 0], ...restrictions.map((p) => [...p])].sort((a, b) => a[0] - b[0]);
  if (points[points.length - 1][0] !== n) points.push([n, n - 1]);
  for (let i = 1; i < points.length; i++) {
    points[i][1] = Math.min(points[i][1], points[i - 1][1] + points[i][0] - points[i - 1][0]);
  }
  for (let i = points.length - 2; i >= 0; i--) {
    points[i][1] = Math.min(points[i][1], points[i + 1][1] + points[i + 1][0] - points[i][0]);
  }
  let best = 0;
  for (let i = 1; i < points.length; i++) {
    const [a, h] = points[i - 1];
    const [b, g] = points[i];
    best = Math.max(best, Math.floor((h + g + b - a) / 2));
  }
  return best;
}

module.exports = { maxBuilding };
