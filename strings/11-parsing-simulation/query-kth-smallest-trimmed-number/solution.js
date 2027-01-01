function smallestTrimmedNumbers(nums, queries) {
  return queries.map(([k, trim]) => {
    const cut = nums.map((x, i) => [x.slice(-trim), i]);
    cut.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]));
    return cut[k - 1][1];
  });
}

module.exports = { smallestTrimmedNumbers };
