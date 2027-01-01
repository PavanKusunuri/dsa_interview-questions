function winnerOfGame(colors) {
  let score = 0;
  for (let i = 1; i < colors.length - 1; i++) {
    const window = colors.slice(i - 1, i + 2);
    if (window === 'AAA') score++;
    else if (window === 'BBB') score--;
  }
  return score > 0;
}

module.exports = { winnerOfGame };
