function solveSudoku(board) {
  const rows = new Array(9).fill(0);
  const cols = new Array(9).fill(0);
  const boxes = new Array(9).fill(0);
  const empty = [];
  const box = (r, c) => Math.floor(r / 3) * 3 + Math.floor(c / 3);
  const toggle = (r, c, bit) => {
    rows[r] ^= bit;
    cols[c] ^= bit;
    boxes[box(r, c)] ^= bit;
  };
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (board[r][c] === '.') empty.push([r, c]);
      else toggle(r, c, 1 << Number(board[r][c]));
    }
  }
  const free = ([r, c]) => 0x3fe & ~(rows[r] | cols[c] | boxes[box(r, c)]);
  const count = (mask) => {
    let n = 0;
    for (; mask; mask &= mask - 1) n++;
    return n;
  };
  const solve = (k) => {
    if (k === empty.length) return true;
    let best = k;
    for (let i = k + 1; i < empty.length; i++) if (count(free(empty[i])) < count(free(empty[best]))) best = i;
    [empty[k], empty[best]] = [empty[best], empty[k]];
    const [r, c] = empty[k];
    for (let options = free(empty[k]); options; options &= options - 1) {
      const bit = options & -options;
      toggle(r, c, bit);
      board[r][c] = String(Math.log2(bit));
      if (solve(k + 1)) return true;
      toggle(r, c, bit);
    }
    board[r][c] = '.';
    return false;
  };
  solve(0);
}

module.exports = { solveSudoku };
