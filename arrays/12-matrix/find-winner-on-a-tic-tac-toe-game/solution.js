function tictactoe(moves) {
  const lines = new Array(8).fill(0);
  for (let turn = 0; turn < moves.length; turn++) {
    const [r, c] = moves[turn];
    const mark = turn % 2 ? -1 : 1;
    const touched = [r, 3 + c];
    if (r === c) touched.push(6);
    if (r + c === 2) touched.push(7);
    for (const line of touched) {
      lines[line] += mark;
      if (Math.abs(lines[line]) === 3) return mark === 1 ? 'A' : 'B';
    }
  }
  return moves.length === 9 ? 'Draw' : 'Pending';
}

module.exports = { tictactoe };
