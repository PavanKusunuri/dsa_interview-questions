function minZeroArray(nums, queries) {
  const difference = new Array(nums.length + 1).fill(0);
  let used = 0;
  let cover = 0;
  for (let i = 0; i < nums.length; i++) {
    cover += difference[i];
    while (cover < nums[i]) {
      if (used === queries.length) return -1;
      const [left, right, value] = queries[used++];
      if (right < i) continue;
      difference[Math.max(left, i)] += value;
      difference[right + 1] -= value;
      if (left <= i) cover += value;
    }
  }
  return used;
}

module.exports = { minZeroArray };
