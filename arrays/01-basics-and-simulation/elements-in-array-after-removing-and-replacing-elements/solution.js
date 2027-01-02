function elementInNums(nums, queries) {
  const n = nums.length;
  return queries.map(([time, index]) => {
    const t = time % (2 * n);
    if (t < n) return t + index < n ? nums[t + index] : -1;
    return index < t - n ? nums[index] : -1;
  });
}

module.exports = { elementInNums };
