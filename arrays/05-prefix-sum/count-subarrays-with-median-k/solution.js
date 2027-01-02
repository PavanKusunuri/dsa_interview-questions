function countSubarrays(nums, k) {
  const at = nums.indexOf(k);
  const left = new Map([[0, 1]]);
  let balance = 0;
  for (let i = at - 1; i >= 0; i--) {
    balance += nums[i] > k ? 1 : -1;
    left.set(balance, (left.get(balance) ?? 0) + 1);
  }
  let total = 0;
  balance = 0;
  for (let i = at; i < nums.length; i++) {
    if (i > at) balance += nums[i] > k ? 1 : -1;
    total += (left.get(-balance) ?? 0) + (left.get(1 - balance) ?? 0);
  }
  return total;
}

module.exports = { countSubarrays };
