function maxPower(stations, r, k) {
  const n = stations.length;
  const prefix = [0];
  for (const s of stations) prefix.push(prefix[prefix.length - 1] + s);
  const power = stations.map((_, i) => prefix[Math.min(n, i + r + 1)] - prefix[Math.max(0, i - r)]);
  const possible = (target) => {
    const added = new Array(n).fill(0);
    let window = 0;
    let used = 0;
    for (let i = 0; i < n; i++) {
      if (i > 2 * r) window -= added[i - 2 * r - 1];
      const need = target - power[i] - window;
      if (need <= 0) continue;
      used += need;
      if (used > k) return false;
      added[i] = need;
      window += need;
    }
    return true;
  };
  let low = power.reduce((a, b) => Math.min(a, b));
  let high = low + k;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (possible(mid)) low = mid;
    else high = mid - 1;
  }
  return low;
}

module.exports = { maxPower };
