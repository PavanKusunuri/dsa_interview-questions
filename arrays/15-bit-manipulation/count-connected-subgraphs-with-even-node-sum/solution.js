function evenSumSubgraphs(nums, edges) {
  const n = nums.length;
  const adjacent = new Array(n).fill(0);
  for (const [u, v] of edges) {
    adjacent[u] |= 1 << v;
    adjacent[v] |= 1 << u;
  }
  const connected = new Array(1 << n).fill(false);
  const odd = new Array(1 << n).fill(0);
  let count = 0;
  for (let mask = 1; mask < 1 << n; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    odd[mask] = odd[mask & (mask - 1)] ^ nums[low];
    connected[mask] = !(mask & (mask - 1));
    for (let i = 0; i < n && !connected[mask]; i++) {
      connected[mask] = Boolean((mask >> i) & 1) && connected[mask ^ (1 << i)] && (adjacent[i] & mask) !== 0;
    }
    if (connected[mask] && !odd[mask]) count++;
  }
  return count;
}

module.exports = { evenSumSubgraphs };
