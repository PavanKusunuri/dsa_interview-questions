function findNumbers(nums) {
  return nums.filter((x) => String(x).length % 2 === 0).length;
}

module.exports = { findNumbers };
