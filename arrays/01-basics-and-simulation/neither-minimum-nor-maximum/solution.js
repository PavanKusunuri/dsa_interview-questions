function findNonMinOrMax(nums) {
  return nums.length > 2 ? nums.slice(0, 3).sort((a, b) => a - b)[1] : -1;
}

module.exports = { findNonMinOrMax };
