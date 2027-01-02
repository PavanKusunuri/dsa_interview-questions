function internalAngles(sides) {
  const [a, b, c] = [...sides].sort((x, y) => x - y);
  if (a + b <= c) return [];
  const degrees = (x, y, z) => (Math.acos((y * y + z * z - x * x) / (2 * y * z)) * 180) / Math.PI;
  const first = degrees(a, b, c);
  const second = degrees(b, a, c);
  return [first, second, 180 - first - second];
}

module.exports = { internalAngles };
