function firstStableIndex(nums, k) {
  for (let i = 0; i < nums.length; i++) {
    if (Math.max(...nums.slice(0, i + 1)) - Math.min(...nums.slice(i)) <= k) return i;
  }
  return -1;
}

module.exports = { firstStableIndex };
