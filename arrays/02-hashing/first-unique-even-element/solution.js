function firstUniqueEven(nums) {
  const count = new Map();
  for (const x of nums) count.set(x, (count.get(x) ?? 0) + 1);
  return nums.find((x) => x % 2 === 0 && count.get(x) === 1) ?? -1;
}

module.exports = { firstUniqueEven };
