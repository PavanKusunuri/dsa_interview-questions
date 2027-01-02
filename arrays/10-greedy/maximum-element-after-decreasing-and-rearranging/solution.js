function maximumElementAfterDecrementingAndRearranging(arr) {
  return [...arr].sort((a, b) => a - b).reduce((top, x) => Math.min(x, top + 1), 0);
}

module.exports = { maximumElementAfterDecrementingAndRearranging };
