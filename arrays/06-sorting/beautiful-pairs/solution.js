function beautifulPair(nums1, nums2) {
  const first = new Map();
  let duplicate = null;
  nums1.forEach((x, i) => {
    const key = `${x},${nums2[i]}`;
    if (!first.has(key)) first.set(key, i);
    else if (!duplicate || first.get(key) < duplicate[0]) duplicate = [first.get(key), i];
  });
  if (duplicate) return duplicate;
  const points = nums1.map((x, i) => [x, nums2[i], i]).sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const less = (a, b) => (a[0] - b[0] || a[1] - b[1] || a[2] - b[2]) < 0;
  const solve = (low, high) => {
    if (high - low < 2) return [Infinity, -1, -1];
    const mid = (low + high) >> 1;
    const middle = points[mid][0];
    const a = solve(low, mid);
    const b = solve(mid, high);
    let best = less(a, b) ? a : b;
    const strip = points.slice(low, high).filter((p) => Math.abs(p[0] - middle) <= best[0]);
    strip.sort((p, q) => p[1] - q[1]);
    for (let s = 0; s < strip.length; s++) {
      const [x, y, i] = strip[s];
      for (let t = s + 1; t < strip.length && strip[t][1] - y <= best[0]; t++) {
        const [u, v, j] = strip[t];
        const candidate = [Math.abs(x - u) + v - y, Math.min(i, j), Math.max(i, j)];
        if (less(candidate, best)) best = candidate;
      }
    }
    return best;
  };
  return solve(0, points.length).slice(1);
}

module.exports = { beautifulPair };
