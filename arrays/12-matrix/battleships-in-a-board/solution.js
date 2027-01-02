function countBattleships(board) {
  let count = 0;
  board.forEach((row, r) =>
    row.forEach((v, c) => {
      if (v === 'X' && board[r - 1]?.[c] !== 'X' && row[c - 1] !== 'X') count++;
    })
  );
  return count;
}

module.exports = { countBattleships };
