function kthLargestNumber(nums, k) {
  return [...nums].sort((a, b) => b.length - a.length || (a < b ? 1 : a > b ? -1 : 0))[k - 1];
}

module.exports = { kthLargestNumber };
