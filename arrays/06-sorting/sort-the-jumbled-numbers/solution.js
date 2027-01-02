function sortJumbled(mapping, nums) {
  const value = (x) => Number([...String(x)].map((d) => mapping[d]).join(''));
  return nums
    .map((x) => [value(x), x])
    .sort((a, b) => a[0] - b[0])
    .map(([, x]) => x);
}

module.exports = { sortJumbled };
