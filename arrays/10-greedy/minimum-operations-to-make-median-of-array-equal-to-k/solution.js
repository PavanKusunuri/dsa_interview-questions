function minOperationsToMakeMedianK(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  const mid = s.length >> 1;
  return s.reduce((total, x, i) => {
    if (i < mid) return total + Math.max(0, x - k);
    if (i > mid) return total + Math.max(0, k - x);
    return total + Math.abs(x - k);
  }, 0);
}

module.exports = { minOperationsToMakeMedianK };
