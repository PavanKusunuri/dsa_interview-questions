function canWin(currentState) {
  const memo = new Map();
  const win = (state) => {
    if (memo.has(state)) return memo.get(state);
    let result = false;
    for (let i = 0; i + 1 < state.length && !result; i++) {
      if (state[i] === '+' && state[i + 1] === '+') {
        result = !win(state.slice(0, i) + '--' + state.slice(i + 2));
      }
    }
    memo.set(state, result);
    return result;
  };
  return win(currentState);
}

module.exports = { canWin };
