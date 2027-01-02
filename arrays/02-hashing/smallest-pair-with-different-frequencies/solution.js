function minDistinctFreqPair(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  const values = [...count.keys()].sort((a, b) => a - b);
  const y = values.find((v) => count.get(v) !== count.get(values[0]));
  return y === undefined ? [-1, -1] : [values[0], y];
}

module.exports = { minDistinctFreqPair };
