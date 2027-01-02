function numRookCaptures(board) {
  let r = 0;
  let c = 0;
  board.forEach((row, i) =>
    row.forEach((v, j) => {
      if (v === 'R') [r, c] = [i, j];
    })
  );
  let total = 0;
  for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
    let [i, j] = [r + dr, c + dc];
    while (board[i]?.[j] === '.') [i, j] = [i + dr, j + dc];
    if (board[i]?.[j] === 'p') total++;
  }
  return total;
}

module.exports = { numRookCaptures };
