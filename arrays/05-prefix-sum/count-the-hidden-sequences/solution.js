function numberOfArrays(differences, lower, upper) {
  let value = 0;
  let low = 0;
  let high = 0;
  for (const d of differences) {
    value += d;
    low = Math.min(low, value);
    high = Math.max(high, value);
  }
  return Math.max(0, upper - lower - (high - low) + 1);
}

module.exports = { numberOfArrays };
