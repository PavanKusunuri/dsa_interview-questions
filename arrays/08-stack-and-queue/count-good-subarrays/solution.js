function countGoodSubarrays(nums) {
  const n = nums.length;
  const reach = (order, ties) => {
    const none = order > 0 ? -1 : n;
    const last = new Array(30).fill(none);
    const previous = new Map();
    const edge = new Array(n);
    for (let i = order > 0 ? 0 : n - 1; i >= 0 && i < n; i += order) {
      const x = nums[i];
      let stop = none;
      for (let bit = 0; bit < 30; bit++) {
        if (!((x >> bit) & 1) && (last[bit] - stop) * order > 0) stop = last[bit];
      }
      if (ties && previous.has(x) && (previous.get(x) - stop) * order > 0) stop = previous.get(x);
      edge[i] = stop;
      previous.set(x, i);
      for (let bit = 0; bit < 30; bit++) if ((x >> bit) & 1) last[bit] = i;
    }
    return edge;
  };
  const left = reach(1, true);
  const right = reach(-1, false);
  return nums.reduce((total, _, i) => total + (i - left[i]) * (right[i] - i), 0);
}

module.exports = { countGoodSubarrays };
