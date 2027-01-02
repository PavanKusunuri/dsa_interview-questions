function minXor(nums, k) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] ^ x);
  const n = nums.length;
  let best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let parts = 1; parts <= k; parts++) {
    const grown = new Array(n + 1).fill(Infinity);
    for (let i = parts; i <= n; i++) {
      for (let j = parts - 1; j < i; j++) {
        grown[i] = Math.min(grown[i], Math.max(best[j], prefix[i] ^ prefix[j]));
      }
    }
    best = grown;
  }
  return best[n];
}

module.exports = { minXor };
