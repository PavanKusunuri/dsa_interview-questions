function canReachCorner(xCorner, yCorner, circles) {
  const n = circles.length;
  const parent = Array.from({ length: n + 2 }, (_, i) => i);
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const X = BigInt(xCorner);
  const Y = BigInt(yCorner);
  const big = circles.map((c) => c.map(BigInt));
  for (let i = 0; i < n; i++) {
    const [x, y, r] = big[i];
    if (x * x + y * y <= r * r || (x - X) ** 2n + (y - Y) ** 2n <= r * r) return false;
    const [cx, cy, cr] = circles[i];
    if ((cx <= cr && cy <= yCorner) || (Math.abs(cy - yCorner) <= cr && cx <= xCorner)) parent[find(i)] = find(n);
    if ((cy <= cr && cx <= xCorner) || (Math.abs(cx - xCorner) <= cr && cy <= yCorner)) parent[find(i)] = find(n + 1);
    for (let j = 0; j < i; j++) {
      const [a, b, s] = big[j];
      if ((x - a) ** 2n + (y - b) ** 2n <= (r + s) ** 2n && x * s + a * r < (r + s) * X && y * s + b * r < (r + s) * Y) {
        parent[find(i)] = find(j);
      }
    }
  }
  return find(n) !== find(n + 1);
}

module.exports = { canReachCorner };
