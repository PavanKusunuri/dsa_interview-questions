function maxArea(coords) {
  let best = 0;
  for (const points of [coords, coords.map(([x, y]) => [y, x])]) {
    const ranges = new Map();
    let left = Infinity;
    let right = -Infinity;
    for (const [x, y] of points) {
      const range = ranges.get(x);
      if (!range) ranges.set(x, [y, y]);
      else {
        range[0] = Math.min(range[0], y);
        range[1] = Math.max(range[1], y);
      }
      left = Math.min(left, x);
      right = Math.max(right, x);
    }
    for (const [x, [low, high]] of ranges) best = Math.max(best, (high - low) * Math.max(x - left, right - x));
  }
  return best || -1;
}

module.exports = { maxArea };
