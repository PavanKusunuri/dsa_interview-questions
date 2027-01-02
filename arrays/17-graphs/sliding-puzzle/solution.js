function slidingPuzzle(board) {
  const start = board.flat().join('');
  const swaps = [[1, 3], [0, 2, 4], [1, 5], [0, 4], [1, 3, 5], [2, 4]];
  const queue = [[start, 0]];
  const seen = new Set([start]);
  for (const [state, moves] of queue) {
    if (state === '123450') return moves;
    const z = state.indexOf('0');
    for (const j of swaps[z]) {
      const cells = [...state];
      [cells[z], cells[j]] = [cells[j], cells[z]];
      const following = cells.join('');
      if (!seen.has(following)) {
        seen.add(following);
        queue.push([following, moves + 1]);
      }
    }
  }
  return -1;
}

module.exports = { slidingPuzzle };
