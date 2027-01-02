function isWinner(player1, player2) {
  const score = (pins) =>
    pins.reduce((total, x, i) => total + x * (pins[i - 1] === 10 || pins[i - 2] === 10 ? 2 : 1), 0);
  const a = score(player1);
  const b = score(player2);
  return a === b ? 0 : a > b ? 1 : 2;
}

module.exports = { isWinner };
