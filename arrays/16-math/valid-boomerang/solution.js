function isBoomerang(points) {
  const [[ax, ay], [bx, by], [cx, cy]] = points;
  return (bx - ax) * (cy - ay) !== (cx - ax) * (by - ay);
}

module.exports = { isBoomerang };
