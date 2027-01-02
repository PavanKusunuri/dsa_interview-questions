function tourOfKnight(m, n, r, c) {
  const board = Array.from({ length: m }, () => new Array(n).fill(-1));
  const jumps = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const free = (x, y) => jumps.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => board[a]?.[b] === -1);
  const visit = (x, y, step) => {
    board[x][y] = step;
    if (step === m * n - 1) return true;
    const next = free(x, y).sort((p, q) => free(...p).length - free(...q).length);
    if (next.some(([a, b]) => visit(a, b, step + 1))) return true;
    board[x][y] = -1;
    return false;
  };
  visit(r, c, 0);
  return board;
}

module.exports = { tourOfKnight };
