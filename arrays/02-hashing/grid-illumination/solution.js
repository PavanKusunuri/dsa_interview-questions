function gridIllumination(n, lamps, queries) {
  const on = new Set(lamps.map(([r, c]) => `${r},${c}`));
  const lines = [new Map(), new Map(), new Map(), new Map()];
  const keys = (r, c) => [r, c, r - c, r + c];
  const add = (r, c, by) => keys(r, c).forEach((key, i) => lines[i].set(key, (lines[i].get(key) ?? 0) + by));
  for (const lamp of on) add(...lamp.split(',').map(Number), 1);
  return queries.map(([r, c]) => {
    const lit = keys(r, c).some((key, i) => lines[i].get(key) > 0) ? 1 : 0;
    for (let i = r - 1; i <= r + 1; i++) {
      for (let j = c - 1; j <= c + 1; j++) {
        if (on.delete(`${i},${j}`)) add(i, j, -1);
      }
    }
    return lit;
  });
}

module.exports = { gridIllumination };
