function maxSum(nums, k, m) {
  const n = nums.length;
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  let best = new Array(n + 1).fill(0);
  for (let used = 1; used <= k; used++) {
    const grown = new Array(n + 1).fill(-Infinity);
    let start = -Infinity;
    let open = -Infinity;
    for (let i = used * m; i <= n; i++) {
      start = Math.max(start, best[i - m] - prefix[i - m]);
      open = Math.max(prefix[i] + start, open + nums[i - 1]);
      grown[i] = Math.max(grown[i - 1], open);
    }
    best = grown;
  }
  return best[n];
}

module.exports = { maxSum };
