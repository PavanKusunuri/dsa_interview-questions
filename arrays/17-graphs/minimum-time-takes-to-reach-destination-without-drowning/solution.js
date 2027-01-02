function minimumSeconds(land) {
  const n = land[0].length;
  const around = (r, c) => [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([a, b]) => land[a]?.[b] !== undefined);
  const flood = new Map();
  let queue = [];
  land.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v !== '*') return;
      flood.set(r * n + c, 0);
      queue.push([r, c]);
    }),
  );
  for (const [r, c] of queue) {
    for (const [a, b] of around(r, c)) {
      if (flood.has(a * n + b) || land[a][b] === 'X' || land[a][b] === 'D') continue;
      flood.set(a * n + b, flood.get(r * n + c) + 1);
      queue.push([a, b]);
    }
  }
  const r0 = land.findIndex((row) => row.includes('S'));
  const c0 = land[r0].indexOf('S');
  const time = new Map([[r0 * n + c0, 0]]);
  queue = [[r0, c0]];
  for (const [r, c] of queue) {
    for (const [a, b] of around(r, c)) {
      const arrival = time.get(r * n + c) + 1;
      if (time.has(a * n + b) || land[a][b] === 'X' || arrival >= (flood.get(a * n + b) ?? Infinity)) continue;
      if (land[a][b] === 'D') return arrival;
      time.set(a * n + b, arrival);
      queue.push([a, b]);
    }
  }
  return -1;
}

module.exports = { minimumSeconds };
