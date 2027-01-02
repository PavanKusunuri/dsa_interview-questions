function minSessions(tasks, sessionTime) {
  const n = tasks.length;
  // encoded as sessions * 100 + time used in the last session
  const best = new Array(1 << n).fill(Infinity);
  best[0] = 100;
  for (let mask = 0; mask < 1 << n; mask++) {
    const sessions = Math.floor(best[mask] / 100);
    const used = best[mask] % 100;
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      const candidate =
        used + tasks[i] <= sessionTime ? sessions * 100 + used + tasks[i] : (sessions + 1) * 100 + tasks[i];
      best[mask | (1 << i)] = Math.min(best[mask | (1 << i)], candidate);
    }
  }
  return Math.floor(best[(1 << n) - 1] / 100);
}

module.exports = { minSessions };
