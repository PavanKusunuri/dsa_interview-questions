function subarraySum(nums) {
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  return nums.reduce((total, x, i) => total + prefix[i + 1] - prefix[Math.max(0, i - x)], 0);
}

module.exports = { subarraySum };
