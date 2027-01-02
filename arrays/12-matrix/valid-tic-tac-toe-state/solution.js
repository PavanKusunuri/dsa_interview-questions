function validTicTacToe(board) {
  const lines = [...board];
  for (let c = 0; c < 3; c++) lines.push(board.map((row) => row[c]).join(''));
  lines.push([0, 1, 2].map((i) => board[i][i]).join(''), [0, 1, 2].map((i) => board[i][2 - i]).join(''));
  const count = (ch) => [...board.join('')].filter((c) => c === ch).length;
  const x = count('X');
  const o = count('O');
  if (x - o !== 0 && x - o !== 1) return false;
  if (lines.includes('XXX') && x !== o + 1) return false;
  return !(lines.includes('OOO') && x !== o);
}

module.exports = { validTicTacToe };
