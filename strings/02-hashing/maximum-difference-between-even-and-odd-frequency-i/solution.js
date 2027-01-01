function maxDifference(s) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const values = Object.values(count);
  return Math.max(...values.filter((v) => v % 2)) - Math.min(...values.filter((v) => v % 2 === 0));
}

module.exports = { maxDifference };
