function isNStraightHand(hand, groupSize) {
  const count = new Map();
  for (const card of hand) count.set(card, (count.get(card) ?? 0) + 1);
  for (const card of [...count.keys()].sort((a, b) => a - b)) {
    const need = count.get(card);
    if (!need) continue;
    for (let value = card; value < card + groupSize; value++) {
      if ((count.get(value) ?? 0) < need) return false;
      count.set(value, count.get(value) - need);
    }
  }
  return true;
}

module.exports = { isNStraightHand };
