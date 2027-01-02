function goodIndices(nums, k) {
  const n = nums.length;
  const after = new Array(n).fill(1);
  for (let i = n - 2; i >= 0; i--) if (nums[i] <= nums[i + 1]) after[i] = after[i + 1] + 1;
  let before = 1;
  const result = [];
  for (let i = 1; i < n - k; i++) {
    if (i >= k && before >= k && after[i + 1] >= k) result.push(i);
    before = nums[i] <= nums[i - 1] ? before + 1 : 1;
  }
  return result;
}

module.exports = { goodIndices };
