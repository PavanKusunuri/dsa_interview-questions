function countLatticePoints(circles) {
  const points = new Set();
  for (const [x, y, r] of circles) {
    for (let i = x - r; i <= x + r; i++) {
      const half = Math.floor(Math.sqrt(r * r - (i - x) ** 2));
      for (let j = y - half; j <= y + half; j++) points.add(i * 1000 + j);
    }
  }
  return points.size;
}

module.exports = { countLatticePoints };
