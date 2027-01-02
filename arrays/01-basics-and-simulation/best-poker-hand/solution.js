function bestHand(ranks, suits) {
  if (new Set(suits).size === 1) return 'Flush';
  const most = Math.max(...ranks.map((r) => ranks.filter((x) => x === r).length));
  if (most >= 3) return 'Three of a Kind';
  return most === 2 ? 'Pair' : 'High Card';
}

module.exports = { bestHand };
