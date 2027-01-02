function longestSubarray(nums, k) {
  const first = new Map([[0, 0]]);
  const starts = [[0, 0]];
  const handled = new Map();
  const reach = new Array(k).fill(Infinity);
  let prefix = 0;
  let best = 0;
  nums.forEach((x, j) => {
    const r = (((2 * x) % k) + k) % k;
    for (let at = handled.get(r) ?? 0; at < starts.length; at++) {
      const [value, i] = starts[at];
      const s = (value + r) % k;
      reach[s] = Math.min(reach[s], i);
    }
    handled.set(r, starts.length);
    prefix = (((prefix + x) % k) + k) % k;
    const start = Math.min(reach[prefix], first.get(prefix) ?? Infinity);
    if (start <= j) best = Math.max(best, j + 1 - start);
    if (!first.has(prefix)) {
      first.set(prefix, j + 1);
      starts.push([prefix, j + 1]);
    }
  });
  return best;
}

module.exports = { longestSubarray };
