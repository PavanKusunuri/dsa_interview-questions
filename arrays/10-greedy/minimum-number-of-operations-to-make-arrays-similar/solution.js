function makeSimilar(nums, target) {
  const ordered = (values) => [...values].sort((a, b) => (a % 2) - (b % 2) || a - b);
  const other = ordered(target);
  return ordered(nums).reduce((total, x, i) => total + Math.abs(x - other[i]), 0) / 4;
}

module.exports = { makeSimilar };
