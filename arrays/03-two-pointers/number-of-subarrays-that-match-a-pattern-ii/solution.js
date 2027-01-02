function countMatchingSubarrays(nums, pattern) {
  const m = pattern.length;
  const fail = new Array(m).fill(0);
  let k = 0;
  for (let i = 1; i < m; i++) {
    while (k && pattern[i] !== pattern[k]) k = fail[k - 1];
    if (pattern[i] === pattern[k]) k++;
    fail[i] = k;
  }
  let total = 0;
  k = 0;
  for (let i = 1; i < nums.length; i++) {
    const sign = Math.sign(nums[i] - nums[i - 1]);
    while (k && sign !== pattern[k]) k = fail[k - 1];
    if (sign === pattern[k]) k++;
    if (k === m) {
      total++;
      k = fail[k - 1];
    }
  }
  return total;
}

module.exports = { countMatchingSubarrays };
