function sumDivisibleByK(nums, k) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  return [...count].reduce((total, [x, c]) => (c % k ? total : total + x * c), 0);
}

module.exports = { sumDivisibleByK };
