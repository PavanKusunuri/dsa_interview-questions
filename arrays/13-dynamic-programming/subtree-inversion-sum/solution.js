function subtreeInversionSum(edges, nums, k) {
  const adjacent = nums.map(() => []);
  for (const [u, v] of edges) {
    adjacent[u].push(v);
    adjacent[v].push(u);
  }
  const parent = new Array(nums.length).fill(-1);
  const order = [0];
  for (const node of order) {
    for (const child of adjacent[node]) {
      if (child === parent[node]) continue;
      parent[child] = node;
      order.push(child);
    }
  }
  const high = nums.map(() => new Array(k + 1).fill(0));
  const low = nums.map(() => new Array(k + 1).fill(0));
  for (let i = order.length - 1; i >= 0; i--) {
    const node = order[i];
    const value = nums[node];
    const best = high[node].map((_, d) => value + high[node][Math.min(d + 1, k)]);
    const worst = low[node].map((_, d) => value + low[node][Math.min(d + 1, k)]);
    best[k] = Math.max(best[k], -(value + low[node][1]));
    worst[k] = Math.min(worst[k], -(value + high[node][1]));
    const up = parent[node];
    if (up < 0) return best[k];
    for (let d = 0; d <= k; d++) {
      high[up][d] += best[d];
      low[up][d] += worst[d];
    }
    high[node] = low[node] = null;
  }
}

module.exports = { subtreeInversionSum };
