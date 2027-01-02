function maxArea(height, positions, directions) {
  const changes = new Map();
  const turn = (time, delta) => changes.set(time, (changes.get(time) ?? 0) + delta);
  let slope = 0;
  positions.forEach((p, i) => {
    if (directions[i] === 'U') {
      slope++;
      turn(height - p, -2);
      turn(2 * height - p, 2);
    } else {
      slope--;
      turn(p, 2);
      turn(p + height, -2);
    }
  });
  let total = positions.reduce((a, b) => a + b, 0);
  let best = total;
  let now = 0;
  for (const time of [...changes.keys()].sort((a, b) => a - b)) {
    total += slope * (time - now);
    best = Math.max(best, total);
    slope += changes.get(time);
    now = time;
  }
  return best;
}

module.exports = { maxArea };
