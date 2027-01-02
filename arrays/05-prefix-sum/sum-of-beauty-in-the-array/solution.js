function sumOfBeauties(nums) {
  const n = nums.length;
  const low = new Array(n + 1).fill(Infinity);
  for (let i = n - 1; i >= 0; i--) low[i] = Math.min(low[i + 1], nums[i]);
  let high = nums[0];
  let total = 0;
  for (let i = 1; i < n - 1; i++) {
    if (high < nums[i] && nums[i] < low[i + 1]) total += 2;
    else if (nums[i - 1] < nums[i] && nums[i] < nums[i + 1]) total += 1;
    high = Math.max(high, nums[i]);
  }
  return total;
}

module.exports = { sumOfBeauties };
