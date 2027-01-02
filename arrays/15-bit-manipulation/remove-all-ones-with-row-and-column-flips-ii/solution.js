function removeOnes(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const start = grid.flat().reduce((mask, v, i) => mask | (v << i), 0);
  const clear = [];
  for (let bit = 0; bit < m * n; bit++) {
    const r = Math.floor(bit / n);
    let line = ((1 << n) - 1) << (r * n);
    for (let i = 0; i < m; i++) line |= 1 << (i * n + (bit % n));
    clear.push(line);
  }
  const memo = new Map([[0, 0]]);
  const solve = (mask) => {
    if (memo.has(mask)) return memo.get(mask);
    let best = Infinity;
    for (let bit = 0; bit < m * n; bit++) {
      if ((mask >> bit) & 1) best = Math.min(best, 1 + solve(mask & ~clear[bit]));
    }
    memo.set(mask, best);
    return best;
  };
  return solve(start);
}

module.exports = { removeOnes };
