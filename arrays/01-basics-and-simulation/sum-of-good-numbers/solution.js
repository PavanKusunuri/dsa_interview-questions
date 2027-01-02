function sumOfGoodNumbers(nums, k) {
  return nums.reduce(
    (total, x, i) => ((i < k || x > nums[i - k]) && (i + k >= nums.length || x > nums[i + k]) ? total + x : total),
    0,
  );
}

module.exports = { sumOfGoodNumbers };
