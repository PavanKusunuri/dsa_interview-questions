function shuffle(nums, n) {
  return nums.slice(0, n).flatMap((x, i) => [x, nums[i + n]]);
}

module.exports = { shuffle };
