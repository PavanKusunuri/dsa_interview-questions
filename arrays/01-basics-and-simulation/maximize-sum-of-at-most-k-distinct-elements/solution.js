function maxKDistinct(nums, k) {
  return [...new Set(nums)].sort((a, b) => b - a).slice(0, k);
}

module.exports = { maxKDistinct };
