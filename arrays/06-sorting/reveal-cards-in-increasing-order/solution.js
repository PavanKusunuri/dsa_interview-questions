function deckRevealedIncreasing(deck) {
  const positions = deck.map((_, i) => i);
  const result = new Array(deck.length);
  let head = 0;
  for (const card of [...deck].sort((a, b) => a - b)) {
    result[positions[head++]] = card;
    if (head < positions.length) positions.push(positions[head++]);
  }
  return result;
}

module.exports = { deckRevealedIncreasing };
