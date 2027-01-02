function check(nums) {
  return nums.filter((x, i) => x > nums[(i + 1) % nums.length]).length <= 1;
}

module.exports = { check };
