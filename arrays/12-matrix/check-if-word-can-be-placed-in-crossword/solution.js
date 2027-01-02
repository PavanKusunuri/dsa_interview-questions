function placeWordInCrossword(board, word) {
  const fits = (slot, w) => slot.length === w.length && [...slot].every((s, i) => s === ' ' || s === w[i]);
  const reversed = [...word].reverse().join('');
  const lines = [
    ...board.map((row) => row.join('')),
    ...board[0].map((_, c) => board.map((row) => row[c]).join('')),
  ];
  return lines.some((line) => line.split('#').some((slot) => fits(slot, word) || fits(slot, reversed)));
}

module.exports = { placeWordInCrossword };
