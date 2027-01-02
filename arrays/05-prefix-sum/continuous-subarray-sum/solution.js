function checkSubarraySum(nums, k) {
  const first = new Map([[0, -1]]);
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total = (total + nums[i]) % k;
    if (!first.has(total)) first.set(total, i);
    else if (i - first.get(total) >= 2) return true;
  }
  return false;
}

module.exports = { checkSubarraySum };
