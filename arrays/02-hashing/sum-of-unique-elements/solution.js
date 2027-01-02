function sumOfUnique(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  let total = 0;
  for (const [x, c] of count) if (c === 1) total += x;
  return total;
}

module.exports = { sumOfUnique };
