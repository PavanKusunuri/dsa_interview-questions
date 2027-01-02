function countSpecialIntegers(nums) {
  const where = new Map();
  nums.forEach((x, i) => {
    if (!where.has(x)) where.set(x, []);
    where.get(x).push(i);
  });
  return [...where.values()].filter((p) => p.length >= 3 && p.every((at, i) => at - p[0] === i * (p[1] - p[0])))
    .length;
}

module.exports = { countSpecialIntegers };
