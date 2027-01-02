function nimGame(piles) {
  return piles.reduce((a, b) => a ^ b) !== 0;
}

module.exports = { nimGame };
