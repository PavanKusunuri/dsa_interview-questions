function largestSumOfAverages(nums, k) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const n = nums.length;
  const best = prefix.map((p, i) => (i ? p / i : 0));
  for (let blocks = 1; blocks < k; blocks++) {
    for (let i = n; i > 0; i--) {
      for (let j = 1; j < i; j++) best[i] = Math.max(best[i], best[j] + (prefix[i] - prefix[j]) / (i - j));
    }
  }
  return best[n];
}

module.exports = { largestSumOfAverages };
