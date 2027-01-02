function countSpecialIntegers(nums) {
  const where = new Map();
  nums.forEach((x, i) => {
    if (!where.has(x)) where.set(x, []);
    where.get(x).push(i);
  });
  return [...where.values()].filter((p) => p.length === 3 && p[1] - p[0] === p[2] - p[1]).length;
}

module.exports = { countSpecialIntegers };
