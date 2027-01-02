function countSpecialIntegers(nums) {
  const blocks = new Map();
  nums.forEach((x, i) => {
    if (x !== nums[i - 1]) blocks.set(x, (blocks.get(x) ?? 0) + 1);
  });
  return [...blocks.values()].filter((c) => c === 1).length;
}

module.exports = { countSpecialIntegers };
