function minimumMoves(grid) {
  const spare = [];
  const empty = [];
  grid.forEach((row, r) =>
    row.forEach((v, c) => {
      for (let i = 1; i < v; i++) spare.push([r, c]);
      if (!v) empty.push([r, c]);
    }),
  );
  const memo = new Map();
  const best = (used, i) => {
    if (i === spare.length) return 0;
    if (memo.has(used)) return memo.get(used);
    const [r, c] = spare[i];
    let result = Infinity;
    empty.forEach(([x, y], j) => {
      if ((used >> j) & 1) return;
      result = Math.min(result, Math.abs(r - x) + Math.abs(c - y) + best(used | (1 << j), i + 1));
    });
    memo.set(used, result);
    return result;
  };
  return best(0, 0);
}

module.exports = { minimumMoves };
