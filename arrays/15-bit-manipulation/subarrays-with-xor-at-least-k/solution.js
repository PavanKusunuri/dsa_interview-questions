function countXorSubarrays(nums, k) {
  const levels = [...Array(31).keys()].filter((b) => !((k >> b) & 1));
  const seen = levels.map(() => new Map());
  const exact = new Map();
  const add = (map, key) => map.set(key, (map.get(key) ?? 0) + 1);
  const record = (p) => {
    add(exact, p);
    levels.forEach((b, i) => add(seen[i], p >> b));
  };
  let total = 0;
  let prefix = 0;
  record(0);
  for (const x of nums) {
    prefix ^= x;
    total += exact.get(prefix ^ k) ?? 0;
    levels.forEach((b, i) => (total += seen[i].get((prefix >> b) ^ (k >> b) ^ 1) ?? 0));
    record(prefix);
  }
  return total;
}

module.exports = { countXorSubarrays };
