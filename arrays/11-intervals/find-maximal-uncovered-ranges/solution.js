function findMaximalUncoveredRanges(n, ranges) {
  const result = [];
  let free = 0;
  for (const [start, end] of [...ranges].sort((a, b) => a[0] - b[0])) {
    if (start > free) result.push([free, start - 1]);
    free = Math.max(free, end + 1);
  }
  if (free < n) result.push([free, n - 1]);
  return result;
}

module.exports = { findMaximalUncoveredRanges };
