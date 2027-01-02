function isCovered(ranges, left, right) {
  for (let x = left; x <= right; x++) {
    if (!ranges.some(([a, b]) => a <= x && x <= b)) return false;
  }
  return true;
}

module.exports = { isCovered };
