function assignBikes(workers, bikes) {
  const size = 1 << bikes.length;
  const best = new Array(size).fill(Infinity);
  best[0] = 0;
  let answer = Infinity;
  for (let mask = 0; mask < size; mask++) {
    let w = 0;
    for (let rest = mask; rest; rest &= rest - 1) w++;
    if (w >= workers.length) {
      answer = Math.min(answer, best[mask]);
      continue;
    }
    const [x, y] = workers[w];
    bikes.forEach(([p, q], b) => {
      if ((mask >> b) & 1) return;
      const cost = best[mask] + Math.abs(x - p) + Math.abs(y - q);
      if (cost < best[mask | (1 << b)]) best[mask | (1 << b)] = cost;
    });
  }
  return answer;
}

module.exports = { assignBikes };
