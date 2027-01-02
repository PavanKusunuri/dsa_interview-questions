function countMaxOrSubsets(nums) {
  const ways = new Map([[0, 1]]);
  for (const x of nums) {
    for (const [value, count] of [...ways]) ways.set(value | x, (ways.get(value | x) ?? 0) + count);
  }
  return ways.get(Math.max(...ways.keys()));
}

module.exports = { countMaxOrSubsets };
