function isConvex(points) {
  const n = points.length;
  let positive = false;
  let negative = false;
  for (let i = 0; i < n; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % n];
    const [cx, cy] = points[(i + 2) % n];
    const turn = (bx - ax) * (cy - by) - (by - ay) * (cx - bx);
    if (turn > 0) positive = true;
    if (turn < 0) negative = true;
  }
  return !(positive && negative);
}

module.exports = { isConvex };
