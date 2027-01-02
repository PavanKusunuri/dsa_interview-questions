function wiggleSort(nums) {
  for (let i = 0; i < nums.length - 1; i++) {
    const wrong = i % 2 === 0 ? nums[i] > nums[i + 1] : nums[i] < nums[i + 1];
    if (wrong) [nums[i], nums[i + 1]] = [nums[i + 1], nums[i]];
  }
}

module.exports = { wiggleSort };
