function outerTrees(trees) {
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  const contains = (circle, p) => dist(circle, p) <= circle[2] + 1e-7;
  const fromTwo = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, dist(a, b) / 2];
  const fromThree = (a, b, c) => {
    const [ax, ay] = [b[0] - a[0], b[1] - a[1]];
    const [bx, by] = [c[0] - a[0], c[1] - a[1]];
    const cross = 2 * (ax * by - ay * bx);
    if (!cross) return [fromTwo(a, b), fromTwo(a, c), fromTwo(b, c)].reduce((p, q) => (q[2] > p[2] ? q : p));
    const x = (by * (ax * ax + ay * ay) - ay * (bx * bx + by * by)) / cross;
    const y = (ax * (bx * bx + by * by) - bx * (ax * ax + ay * ay)) / cross;
    return [a[0] + x, a[1] + y, Math.hypot(x, y)];
  };
  const points = [...trees];
  for (let i = points.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [points[i], points[j]] = [points[j], points[i]];
  }
  let circle = [...points[0], 0];
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (contains(circle, p)) continue;
    circle = [...p, 0];
    for (let j = 0; j < i; j++) {
      const q = points[j];
      if (contains(circle, q)) continue;
      circle = fromTwo(p, q);
      for (let k = 0; k < j; k++) {
        if (!contains(circle, points[k])) circle = fromThree(p, q, points[k]);
      }
    }
  }
  return circle;
}

module.exports = { outerTrees };
