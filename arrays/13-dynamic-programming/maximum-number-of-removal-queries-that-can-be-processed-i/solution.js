function maximumProcessableQueries(nums, queries) {
  const n = nums.length;
  const done = Array.from({ length: n }, () => new Array(n).fill(0));
  const advance = (count, value) => count + (count < queries.length && value >= queries[count] ? 1 : 0);
  for (let width = n - 1; width >= 1; width--) {
    for (let i = 0; i + width <= n; i++) {
      const j = i + width - 1;
      if (i) done[i][j] = advance(done[i - 1][j], nums[i - 1]);
      if (j + 1 < n) done[i][j] = Math.max(done[i][j], advance(done[i][j + 1], nums[j + 1]));
    }
  }
  return Math.max(...nums.map((value, i) => advance(done[i][i], value)));
}

module.exports = { maximumProcessableQueries };
