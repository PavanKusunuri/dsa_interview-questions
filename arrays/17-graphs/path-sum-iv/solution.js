function pathSum(nums) {
  const value = new Map(nums.map((x) => [Math.floor(x / 10), x % 10]));
  const walk = (key, above) => {
    const total = above + value.get(key);
    const depth = Math.floor(key / 10);
    const position = key % 10;
    const present = [2 * position - 1, 2 * position].map((p) => (depth + 1) * 10 + p).filter((c) => value.has(c));
    return present.length ? present.reduce((sum, c) => sum + walk(c, total), 0) : total;
  };
  return walk(Math.floor(nums[0] / 10), 0);
}

module.exports = { pathSum };
