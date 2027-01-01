function generatePossibleNextMoves(state) {
  const result = [];
  for (let i = 0; i + 1 < state.length; i++) {
    if (state[i] === '+' && state[i + 1] === '+') {
      result.push(state.slice(0, i) + '--' + state.slice(i + 2));
    }
  }
  return result;
}

module.exports = { generatePossibleNextMoves };
