function countCompleteDayPairs(hours) {
  const seen = new Array(24).fill(0);
  let total = 0;
  for (const h of hours) {
    total += seen[(24 - (h % 24)) % 24];
    seen[h % 24]++;
  }
  return total;
}

module.exports = { countCompleteDayPairs };
