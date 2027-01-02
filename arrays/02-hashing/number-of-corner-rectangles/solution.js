function countCornerRectangles(grid) {
  const pairs = new Map();
  let total = 0;
  for (const row of grid) {
    const ones = [];
    row.forEach((v, c) => {
      if (!v) return;
      for (const a of ones) {
        const key = a * row.length + c;
        const seen = pairs.get(key) ?? 0;
        total += seen;
        pairs.set(key, seen + 1);
      }
      ones.push(c);
    });
  }
  return total;
}

module.exports = { countCornerRectangles };
