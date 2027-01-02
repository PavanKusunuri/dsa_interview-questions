function sumCounts(nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    const seen = new Set();
    for (let j = i; j < nums.length; j++) {
      seen.add(nums[j]);
      total += seen.size ** 2;
    }
  }
  return total;
}

module.exports = { sumCounts };
