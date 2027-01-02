function sellingWood(m, n, prices) {
  const best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (const [h, w, price] of prices) best[h][w] = price;
  for (let h = 1; h <= m; h++) {
    for (let w = 1; w <= n; w++) {
      let value = best[h][w];
      for (let cut = 1; cut <= h / 2; cut++) value = Math.max(value, best[cut][w] + best[h - cut][w]);
      for (let cut = 1; cut <= w / 2; cut++) value = Math.max(value, best[h][cut] + best[h][w - cut]);
      best[h][w] = value;
    }
  }
  return best[m][n];
}

module.exports = { sellingWood };
