function isRectangleCover(rectangles) {
  const corners = new Set();
  let area = 0;
  let [left, bottom, right, top] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x1, y1, x2, y2] of rectangles) {
    area += (x2 - x1) * (y2 - y1);
    [left, bottom] = [Math.min(left, x1), Math.min(bottom, y1)];
    [right, top] = [Math.max(right, x2), Math.max(top, y2)];
    for (const key of [`${x1},${y1}`, `${x1},${y2}`, `${x2},${y1}`, `${x2},${y2}`]) {
      if (!corners.delete(key)) corners.add(key);
    }
  }
  const outer = [`${left},${bottom}`, `${left},${top}`, `${right},${bottom}`, `${right},${top}`];
  return corners.size === 4 && outer.every((k) => corners.has(k)) && area === (right - left) * (top - bottom);
}

module.exports = { isRectangleCover };
