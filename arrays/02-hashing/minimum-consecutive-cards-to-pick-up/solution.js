function minimumCardPickup(cards) {
  const last = new Map();
  let best = Infinity;
  cards.forEach((c, i) => {
    if (last.has(c)) best = Math.min(best, i - last.get(c) + 1);
    last.set(c, i);
  });
  return best === Infinity ? -1 : best;
}

module.exports = { minimumCardPickup };
