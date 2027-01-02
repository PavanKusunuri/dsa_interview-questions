function maximizeSquareArea(m, n, hFences, vFences) {
  const distances = (fences, edge) => {
    const all = [1, ...fences, edge].sort((a, b) => a - b);
    const result = new Set();
    for (let i = 0; i < all.length; i++) {
      for (let j = i + 1; j < all.length; j++) result.add(all[j] - all[i]);
    }
    return result;
  };
  const across = distances(vFences, n);
  let best = 0;
  for (const d of distances(hFences, m)) if (across.has(d)) best = Math.max(best, d);
  return best ? Number((BigInt(best) * BigInt(best)) % 1000000007n) : -1;
}

module.exports = { maximizeSquareArea };
