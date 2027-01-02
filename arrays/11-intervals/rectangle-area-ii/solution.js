function rectangleArea(rectangles) {
  const xs = [...new Set(rectangles.flatMap((r) => [r[0], r[2]]))].sort((a, b) => a - b);
  const byY = [...rectangles].sort((a, b) => a[1] - b[1]);
  let total = 0n;
  for (let i = 0; i + 1 < xs.length; i++) {
    let covered = 0;
    let top = 0;
    for (const [x1, y1, x2, y2] of byY) {
      if (x1 <= xs[i] && x2 >= xs[i + 1] && y2 > top) {
        covered += y2 - Math.max(y1, top);
        top = y2;
      }
    }
    total += BigInt(covered) * BigInt(xs[i + 1] - xs[i]);
  }
  return Number(total % 1000000007n);
}

module.exports = { rectangleArea };
