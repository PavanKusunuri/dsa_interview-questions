function maxDifferenceSubstring(s, k) {
  const n = s.length;
  let best = -Infinity;
  for (const a of '01234') {
    for (const b of '01234') {
      if (a === b) continue;
      const pa = new Int32Array(n + 1);
      const pb = new Int32Array(n + 1);
      const low = [Infinity, Infinity, Infinity, Infinity];
      let left = 0;
      for (let right = 1; right <= n; right++) {
        pa[right] = pa[right - 1] + (s[right - 1] === a ? 1 : 0);
        pb[right] = pb[right - 1] + (s[right - 1] === b ? 1 : 0);
        for (; left <= right - k && pb[right] - pb[left] >= 2; left++) {
          const key = (pa[left] & 1) * 2 + (pb[left] & 1);
          low[key] = Math.min(low[key], pa[left] - pb[left]);
        }
        const key = ((pa[right] & 1) ^ 1) * 2 + (pb[right] & 1);
        best = Math.max(best, pa[right] - pb[right] - low[key]);
      }
    }
  }
  return best;
}

module.exports = { maxDifferenceSubstring };
