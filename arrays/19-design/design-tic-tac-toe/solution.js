class TicTacToe {
  constructor(n) {
    this.n = n;
    this.lines = new Map();
  }

  move(row, col, player) {
    const keys = [`row${row}`, `col${col}`];
    if (row === col) keys.push('diagonal');
    if (row + col === this.n - 1) keys.push('anti');
    let won = false;
    for (const key of keys) {
      const count = (this.lines.get(key) ?? 0) + (player === 1 ? 1 : -1);
      this.lines.set(key, count);
      if (Math.abs(count) === this.n) won = true;
    }
    return won ? player : 0;
  }
}

module.exports = { TicTacToe };
