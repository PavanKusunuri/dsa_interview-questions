function minimumCost(nums, k, dist) {
  const n = nums.length;
  const m = n - 1;
  const rank = new Array(n).fill(0);
  [...nums.keys()]
    .slice(1)
    .sort((a, b) => nums[a] - nums[b] || a - b)
    .forEach((i, r) => (rank[i] = r + 1));
  const count = new Array(m + 1).fill(0);
  const total = new Array(m + 1).fill(0);
  const update = (i, sign) => {
    for (let r = rank[i]; r <= m; r += r & -r) {
      count[r] += sign;
      total[r] += sign * nums[i];
    }
  };
  const smallest = (need) => {
    let at = 0;
    let result = 0;
    for (let step = 1 << 17; step; step >>= 1) {
      if (at + step <= m && count[at + step] <= need) {
        at += step;
        need -= count[at];
        result += total[at];
      }
    }
    return result;
  };
  let best = Infinity;
  for (let i = 1; i < n; i++) {
    update(i, 1);
    if (i > dist + 1) update(i - dist - 1, -1);
    if (i >= dist + 1) best = Math.min(best, smallest(k - 1));
  }
  return nums[0] + best;
}

module.exports = { minimumCost };
