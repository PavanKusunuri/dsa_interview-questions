function minPartitionScore(nums, k) {
  const n = nums.length;
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  let best = prefix.map((s) => (s * (s + 1)) / 2);
  let cut = new Array(n + 1).fill(0);
  for (let parts = 2; parts <= k; parts++) {
    const grown = new Array(n + 1).fill(Infinity);
    const chosen = new Array(n + 1).fill(0);
    let upper = n - 1;
    for (let i = n; i >= parts; i--) {
      for (let j = Math.max(parts - 1, cut[i]); j <= Math.min(i - 1, upper); j++) {
        const s = prefix[i] - prefix[j];
        const cost = best[j] + (s * (s + 1)) / 2;
        if (cost < grown[i]) {
          grown[i] = cost;
          chosen[i] = j;
        }
      }
      upper = chosen[i];
    }
    best = grown;
    cut = chosen;
  }
  return best[n];
}

module.exports = { minPartitionScore };
