function splitPainting(segments) {
  const change = new Map();
  for (const [start, end, colour] of segments) {
    change.set(start, (change.get(start) ?? 0) + colour);
    change.set(end, (change.get(end) ?? 0) - colour);
  }
  const points = [...change.keys()].sort((a, b) => a - b);
  const result = [];
  let running = 0;
  for (let i = 0; i + 1 < points.length; i++) {
    running += change.get(points[i]);
    if (running) result.push([points[i], points[i + 1], running]);
  }
  return result;
}

module.exports = { splitPainting };
