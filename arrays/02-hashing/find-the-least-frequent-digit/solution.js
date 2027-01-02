function getLeastFrequentDigit(n) {
  const count = new Array(10).fill(0);
  for (const d of String(n)) count[d]++;
  let best = -1;
  for (let d = 0; d < 10; d++) if (count[d] && (best < 0 || count[d] < count[best])) best = d;
  return best;
}

module.exports = { getLeastFrequentDigit };
