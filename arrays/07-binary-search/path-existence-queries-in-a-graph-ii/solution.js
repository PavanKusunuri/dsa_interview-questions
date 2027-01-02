function pathExistenceQueries(n, nums, maxDiff, queries) {
  const order = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b]);
  const rank = new Array(n);
  order.forEach((node, i) => (rank[node] = i));
  const far = new Array(n);
  for (let i = 0, j = 0; i < n; i++) {
    while (j + 1 < n && nums[order[j + 1]] - nums[order[i]] <= maxDiff) j++;
    far[i] = j;
  }
  const jumps = [far];
  for (let size = n; size; size >>= 1) {
    const last = jumps[jumps.length - 1];
    jumps.push(last.map((p) => last[p]));
  }
  return queries.map(([u, v]) => {
    let a = Math.min(rank[u], rank[v]);
    const b = Math.max(rank[u], rank[v]);
    if (a === b) return 0;
    let steps = 0;
    for (let level = jumps.length - 1; level >= 0; level--) {
      if (jumps[level][a] < b) {
        a = jumps[level][a];
        steps += 2 ** level;
      }
    }
    return far[a] >= b ? steps + 1 : -1;
  });
}

module.exports = { pathExistenceQueries };
