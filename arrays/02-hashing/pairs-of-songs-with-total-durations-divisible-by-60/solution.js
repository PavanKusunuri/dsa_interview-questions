function numPairsDivisibleBy60(time) {
  const seen = new Array(60).fill(0);
  let total = 0;
  for (const t of time) {
    total += seen[(60 - (t % 60)) % 60];
    seen[t % 60]++;
  }
  return total;
}

module.exports = { numPairsDivisibleBy60 };
