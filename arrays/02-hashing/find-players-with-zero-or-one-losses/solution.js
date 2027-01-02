function findWinners(matches) {
  const losses = new Map();
  for (const [winner, loser] of matches) {
    losses.set(winner, losses.get(winner) ?? 0);
    losses.set(loser, (losses.get(loser) ?? 0) + 1);
  }
  const players = [...losses.keys()].sort((a, b) => a - b);
  return [0, 1].map((wanted) => players.filter((p) => losses.get(p) === wanted));
}

module.exports = { findWinners };
