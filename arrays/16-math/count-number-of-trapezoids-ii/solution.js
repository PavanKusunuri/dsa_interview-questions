const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function countTrapezoids(points) {
  const lines = new Map();
  const middles = new Map();
  const add = (map, outer, inner) => {
    if (!map.has(outer)) map.set(outer, new Map());
    const counts = map.get(outer);
    counts.set(inner, (counts.get(inner) ?? 0) + 1);
  };
  for (let i = 0; i < points.length; i++) {
    for (let j = i + 1; j < points.length; j++) {
      const [x1, y1] = points[i];
      const [x2, y2] = points[j];
      let dx = x2 - x1;
      let dy = y2 - y1;
      const g = gcd(Math.abs(dx), Math.abs(dy));
      dx /= g;
      dy /= g;
      if (dx < 0 || (dx === 0 && dy < 0)) [dx, dy] = [-dx, -dy];
      const slope = `${dx},${dy}`;
      add(lines, slope, dx * y1 - dy * x1);
      add(middles, `${x1 + x2},${y1 + y2}`, slope);
    }
  }
  const pairs = (groups) => {
    let total = 0;
    for (const counts of groups.values()) {
      let earlier = 0;
      for (const c of counts.values()) {
        total += c * earlier;
        earlier += c;
      }
    }
    return total;
  };
  return pairs(lines) - pairs(middles);
}

module.exports = { countTrapezoids };
