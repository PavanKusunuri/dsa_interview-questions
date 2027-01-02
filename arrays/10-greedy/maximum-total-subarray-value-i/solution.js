function maxTotalValue(nums, k) {
  return (Math.max(...nums) - Math.min(...nums)) * k;
}

module.exports = { maxTotalValue };
