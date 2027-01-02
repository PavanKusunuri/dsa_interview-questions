function xorAfterQueries(nums, queries) {
  const a = [...nums];
  for (const [left, right, step, v] of queries) {
    for (let i = left; i <= right; i += step) a[i] = (a[i] * v) % 1000000007;
  }
  return a.reduce((x, y) => x ^ y);
}

module.exports = { xorAfterQueries };
