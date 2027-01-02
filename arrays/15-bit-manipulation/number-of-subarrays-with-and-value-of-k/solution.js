function countSubarrays(nums, k) {
  let ending = new Map();
  let total = 0;
  for (const x of nums) {
    const grown = new Map([[x, 1]]);
    for (const [value, times] of ending) grown.set(value & x, (grown.get(value & x) ?? 0) + times);
    ending = grown;
    total += ending.get(k) ?? 0;
  }
  return total;
}

module.exports = { countSubarrays };
