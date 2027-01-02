function maxDistinctElements(nums, k) {
  let count = 0;
  let last = -Infinity;
  for (const x of [...nums].sort((a, b) => a - b)) {
    const value = Math.max(x - k, last + 1);
    if (value <= x + k) {
      count++;
      last = value;
    }
  }
  return count;
}

module.exports = { maxDistinctElements };
