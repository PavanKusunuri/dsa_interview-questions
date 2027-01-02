function findValueOfPartition(nums) {
  const s = [...nums].sort((a, b) => a - b);
  return s.slice(1).reduce((best, x, i) => Math.min(best, x - s[i]), Infinity);
}

module.exports = { findValueOfPartition };
