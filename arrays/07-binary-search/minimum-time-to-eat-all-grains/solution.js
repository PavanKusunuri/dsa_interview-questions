function minimumTime(hens, grains) {
  const h = [...hens].sort((a, b) => a - b);
  const g = [...grains].sort((a, b) => a - b);
  const enough = (limit) => {
    let i = 0;
    for (const hen of h) {
      if (i === g.length) break;
      const left = hen - g[i];
      if (left > limit) return false;
      const reach = hen + (left > 0 ? Math.max(limit - 2 * left, Math.floor((limit - left) / 2), 0) : limit);
      while (i < g.length && g[i] <= reach) i++;
    }
    return i === g.length;
  };
  let low = 0;
  let high = 2 * (Math.max(h[h.length - 1], g[g.length - 1]) - Math.min(h[0], g[0]));
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (enough(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minimumTime };
