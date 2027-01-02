function largestOverlap(img1, img2) {
  const ones = (img) => {
    const cells = [];
    img.forEach((row, r) => row.forEach((v, c) => v && cells.push([r, c])));
    return cells;
  };
  const shifts = new Map();
  const second = ones(img2);
  let best = 0;
  for (const [a, b] of ones(img1)) {
    for (const [c, d] of second) {
      const key = (c - a) * 100 + (d - b);
      shifts.set(key, (shifts.get(key) ?? 0) + 1);
      best = Math.max(best, shifts.get(key));
    }
  }
  return best;
}

module.exports = { largestOverlap };
