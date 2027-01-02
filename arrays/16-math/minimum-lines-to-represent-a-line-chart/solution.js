function minimumLines(stockPrices) {
  const s = [...stockPrices].sort((a, b) => a[0] - b[0]);
  let lines = 0;
  let px = 0n;
  let py = 0n;
  for (let i = 1; i < s.length; i++) {
    const dx = BigInt(s[i][0] - s[i - 1][0]);
    const dy = BigInt(s[i][1] - s[i - 1][1]);
    if (!lines || dy * px !== py * dx) lines++;
    px = dx;
    py = dy;
  }
  return lines;
}

module.exports = { minimumLines };
