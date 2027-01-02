function countDistinctIntegers(nums) {
  const all = new Set(nums);
  for (const x of nums) all.add(Number([...String(x)].reverse().join('')));
  return all.size;
}

module.exports = { countDistinctIntegers };
