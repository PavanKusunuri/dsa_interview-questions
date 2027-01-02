function countCompleteDayPairs(hours) {
  const count = new Array(24).fill(0);
  for (const h of hours) count[h % 24]++;
  let total = (count[0] * (count[0] - 1)) / 2 + (count[12] * (count[12] - 1)) / 2;
  for (let r = 1; r < 12; r++) total += count[r] * count[24 - r];
  return total;
}

module.exports = { countCompleteDayPairs };
