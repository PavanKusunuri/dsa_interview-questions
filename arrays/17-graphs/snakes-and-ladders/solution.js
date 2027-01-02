function snakesAndLadders(board) {
  const n = board.length;
  const value = (square) => {
    const r = Math.floor((square - 1) / n);
    const c = (square - 1) % n;
    return board[n - 1 - r][r % 2 === 0 ? c : n - 1 - c];
  };
  const rolls = new Map([[1, 0]]);
  const queue = [1];
  for (const square of queue) {
    if (square === n * n) return rolls.get(square);
    for (let step = square + 1; step <= Math.min(square + 6, n * n); step++) {
      const target = value(step) === -1 ? step : value(step);
      if (!rolls.has(target)) {
        rolls.set(target, rolls.get(square) + 1);
        queue.push(target);
      }
    }
  }
  return -1;
}

module.exports = { snakesAndLadders };
