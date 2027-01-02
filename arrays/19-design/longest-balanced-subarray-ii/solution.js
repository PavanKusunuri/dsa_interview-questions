function longestBalanced(nums) {
  const n = nums.length;
  let size = 1;
  while (size < n) size *= 2;
  const low = new Array(2 * size).fill(0);
  const high = new Array(2 * size).fill(0);
  const added = new Array(2 * size).fill(0);
  const update = (node, start, end, left, right, change) => {
    if (right < start || end < left) return;
    if (left <= start && end <= right) {
      low[node] += change;
      high[node] += change;
      added[node] += change;
      return;
    }
    const mid = (start + end) >> 1;
    update(2 * node, start, mid, left, right, change);
    update(2 * node + 1, mid + 1, end, left, right, change);
    low[node] = Math.min(low[2 * node], low[2 * node + 1]) + added[node];
    high[node] = Math.max(high[2 * node], high[2 * node + 1]) + added[node];
  };
  const firstZero = () => {
    if (!(low[1] <= 0 && 0 <= high[1])) return size;
    let node = 1;
    let pending = 0;
    while (node < size) {
      pending += added[node];
      node *= 2;
      if (!(low[node] + pending <= 0 && 0 <= high[node] + pending)) node++;
    }
    return node - size;
  };
  const last = new Map();
  let best = 0;
  nums.forEach((x, r) => {
    update(1, 0, size - 1, (last.get(x) ?? -1) + 1, r, x % 2 ? 1 : -1);
    last.set(x, r);
    const start = firstZero();
    if (start <= r) best = Math.max(best, r - start + 1);
  });
  return best;
}

module.exports = { longestBalanced };
