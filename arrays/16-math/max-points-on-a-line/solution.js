const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function maxPoints(points) {
  let best = 1;
  for (let i = 0; i < points.length; i++) {
    const slopes = new Map();
    for (let j = i + 1; j < points.length; j++) {
      let dx = points[j][0] - points[i][0];
      let dy = points[j][1] - points[i][1];
      const g = gcd(Math.abs(dx), Math.abs(dy));
      [dx, dy] = [dx / g, dy / g];
      if (dx < 0 || (dx === 0 && dy < 0)) [dx, dy] = [-dx, -dy];
      const key = `${dx || 0},${dy || 0}`;
      slopes.set(key, (slopes.get(key) ?? 0) + 1);
      best = Math.max(best, slopes.get(key) + 1);
    }
  }
  return best;
}

module.exports = { maxPoints };
