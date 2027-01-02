function minimumTime(power) {
  const n = power.length;
  const best = new Array(1 << n).fill(Infinity);
  best[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    let gain = 1;
    for (let rest = mask; rest; rest &= rest - 1) gain++;
    power.forEach((p, i) => {
      if ((mask >> i) & 1) return;
      const days = best[mask] + Math.ceil(p / gain);
      if (days < best[mask | (1 << i)]) best[mask | (1 << i)] = days;
    });
  }
  return best[(1 << n) - 1];
}

module.exports = { minimumTime };
