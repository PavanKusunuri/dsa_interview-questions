function getMinDistSum(positions) {
  const total = (x, y) => positions.reduce((sum, [a, b]) => sum + Math.hypot(x - a, y - b), 0);
  let x = positions.reduce((sum, p) => sum + p[0], 0) / positions.length;
  let y = positions.reduce((sum, p) => sum + p[1], 0) / positions.length;
  let best = total(x, y);
  const directions = [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]];
  for (let step = 50; step > 1e-7; ) {
    let moved = false;
    for (const [dx, dy] of directions) {
      const value = total(x + dx * step, y + dy * step);
      if (value < best - 1e-12) {
        x += dx * step;
        y += dy * step;
        best = value;
        moved = true;
        break;
      }
    }
    if (!moved) step /= 2;
  }
  return best;
}

module.exports = { getMinDistSum };
