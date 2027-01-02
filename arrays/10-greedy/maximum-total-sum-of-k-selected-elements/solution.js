function maxSum(nums, k, mul) {
  const top = [...nums].sort((a, b) => b - a).slice(0, k);
  return top.reduce((total, x, i) => total + x * Math.max(1, mul - i), 0);
}

module.exports = { maxSum };
