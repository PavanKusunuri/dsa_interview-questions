const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function interchangeableRectangles(rectangles) {
  const seen = new Map();
  let total = 0;
  for (const [w, h] of rectangles) {
    const g = gcd(w, h);
    const key = `${w / g},${h / g}`;
    total += seen.get(key) ?? 0;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}

module.exports = { interchangeableRectangles };
