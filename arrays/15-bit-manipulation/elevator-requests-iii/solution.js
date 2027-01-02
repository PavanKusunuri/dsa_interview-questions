function elevatorRequests(n, start, requests) {
  const m = requests.length;
  const best = Array.from({ length: 1 << m }, () => new Array(m).fill(Infinity));
  requests.forEach(([arrival, floor], i) => (best[1 << i][i] = Math.max(arrival, Math.abs(start - floor))));
  for (let mask = 1; mask < 1 << m; mask++) {
    for (let last = 0; last < m; last++) {
      const now = best[mask][last];
      if (now === Infinity) continue;
      const here = requests[last][1];
      for (let i = 0; i < m; i++) {
        if ((mask >> i) & 1) continue;
        const [arrival, floor] = requests[i];
        const reached = Math.max(arrival, now + Math.abs(here - floor));
        if (reached < best[mask | (1 << i)][i]) best[mask | (1 << i)][i] = reached;
      }
    }
  }
  return Math.min(...best[(1 << m) - 1]);
}

module.exports = { elevatorRequests };
