function maximumSegmentSum(nums, removeQueries) {
  const n = nums.length;
  const parent = nums.map((_, i) => i);
  const total = new Array(n).fill(0);
  const alive = new Array(n).fill(false);
  const find = (x) => {
    while (parent[x] !== x) x = parent[x] = parent[parent[x]];
    return x;
  };
  const result = new Array(n).fill(0);
  let best = 0;
  for (let q = n - 1; q >= 0; q--) {
    result[q] = best;
    const i = removeQueries[q];
    alive[i] = true;
    total[i] = nums[i];
    for (const j of [i - 1, i + 1]) {
      if (!alive[j]) continue;
      const root = find(j);
      parent[root] = i;
      total[i] += total[root];
    }
    best = Math.max(best, total[i]);
  }
  return result;
}

module.exports = { maximumSegmentSum };
