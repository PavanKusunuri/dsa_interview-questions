function minSkips(dist, speed, hoursBefore) {
  const n = dist.length;
  const best = new Array(n).fill(Infinity);
  best[0] = 0;
  for (let i = 0; i < n - 1; i++) {
    for (let j = n - 1; j >= 0; j--) {
      const rest = Math.ceil((best[j] + dist[i]) / speed) * speed;
      best[j] = Math.min(rest, j ? best[j - 1] + dist[i] : Infinity);
    }
  }
  return best.findIndex((time) => time + dist[n - 1] <= hoursBefore * speed);
}

module.exports = { minSkips };
