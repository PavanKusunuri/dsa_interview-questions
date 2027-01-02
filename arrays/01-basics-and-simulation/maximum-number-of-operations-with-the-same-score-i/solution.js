function maxOperations(nums) {
  let count = 0;
  for (let i = 0; i + 1 < nums.length && nums[i] + nums[i + 1] === nums[0] + nums[1]; i += 2) count++;
  return count;
}

module.exports = { maxOperations };
