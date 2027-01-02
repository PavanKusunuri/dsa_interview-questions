function occurrencesOfElement(nums, queries, x) {
  const spots = [...nums.keys()].filter((i) => nums[i] === x);
  return queries.map((q) => spots[q - 1] ?? -1);
}

module.exports = { occurrencesOfElement };
