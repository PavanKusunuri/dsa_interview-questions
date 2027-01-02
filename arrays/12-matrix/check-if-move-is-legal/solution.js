function checkMove(board, rMove, cMove, color) {
  for (const dr of [-1, 0, 1]) {
    for (const dc of [-1, 0, 1]) {
      if (!dr && !dc) continue;
      let r = rMove + dr;
      let c = cMove + dc;
      let length = 1;
      while (board[r]?.[c] !== undefined && board[r][c] !== '.' && board[r][c] !== color) {
        r += dr;
        c += dc;
        length++;
      }
      if (length > 1 && board[r]?.[c] === color) return true;
    }
  }
  return false;
}

module.exports = { checkMove };
