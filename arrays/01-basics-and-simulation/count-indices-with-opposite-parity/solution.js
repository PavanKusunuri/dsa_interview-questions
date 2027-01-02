function countOppositeParity(nums) {
  const seen = [0, 0];
  const result = new Array(nums.length);
  for (let i = nums.length - 1; i >= 0; i--) {
    result[i] = seen[1 - (nums[i] % 2)];
    seen[nums[i] % 2]++;
  }
  return result;
}

module.exports = { countOppositeParity };
