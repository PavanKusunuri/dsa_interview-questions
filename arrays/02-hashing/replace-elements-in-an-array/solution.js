function arrayChange(nums, operations) {
  const result = [...nums];
  const where = new Map(result.map((x, i) => [x, i]));
  for (const [before, after] of operations) {
    const i = where.get(before);
    where.delete(before);
    result[i] = after;
    where.set(after, i);
  }
  return result;
}

module.exports = { arrayChange };
