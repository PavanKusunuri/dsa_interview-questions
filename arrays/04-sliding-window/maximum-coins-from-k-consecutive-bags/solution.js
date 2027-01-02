function maximumCoins(coins, k) {
  const startingAtLeft = (segments) => {
    segments.sort((a, b) => a[0] - b[0]);
    let best = 0;
    let total = 0;
    let j = 0;
    for (const [left, right, value] of segments) {
      const end = left + k - 1;
      while (j < segments.length && segments[j][1] <= end) {
        const [a, b, c] = segments[j++];
        total += (b - a + 1) * c;
      }
      let partial = 0;
      if (j < segments.length && segments[j][0] <= end) partial = (end - segments[j][0] + 1) * segments[j][2];
      best = Math.max(best, total + partial);
      total -= (right - left + 1) * value;
    }
    return best;
  };
  return Math.max(
    startingAtLeft(coins.map((s) => [...s])),
    startingAtLeft(coins.map(([l, r, c]) => [-r, -l, c])),
  );
}

module.exports = { maximumCoins };
