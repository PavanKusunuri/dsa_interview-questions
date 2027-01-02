function longestCommonSubpath(n, paths) {
  // two hashes with moduli below 2^26, so every product is exact
  const mods = [67108859, 67108837];
  const bases = mods.map((m) => 100003 + Math.floor(Math.random() * (m - 200006)));
  const shared = (k) => {
    const tops = mods.map((m, j) => {
      let top = 1;
      for (let i = 0; i < k; i++) top = (top * bases[j]) % m;
      return top;
    });
    let common = null;
    for (const path of paths) {
      const found = new Set();
      const h = [0, 0];
      for (let i = 0; i < path.length; i++) {
        for (let j = 0; j < 2; j++) {
          h[j] = (h[j] * bases[j] + path[i] + 1) % mods[j];
          if (i >= k) h[j] = (h[j] - (((path[i - k] + 1) * tops[j]) % mods[j]) + mods[j]) % mods[j];
        }
        const key = h[0] * 67108864 + h[1];
        if (i >= k - 1 && (common === null || common.has(key))) found.add(key);
      }
      common = found;
      if (!common.size) return false;
    }
    return true;
  };
  let low = 0;
  let high = paths.reduce((a, p) => Math.min(a, p.length), Infinity);
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (shared(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { longestCommonSubpath };
