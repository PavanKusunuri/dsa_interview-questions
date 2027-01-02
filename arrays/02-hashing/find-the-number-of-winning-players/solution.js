function winningPlayerCount(n, pick) {
  const count = new Map();
  const winners = new Set();
  for (const [x, y] of pick) {
    const key = `${x},${y}`;
    count.set(key, (count.get(key) ?? 0) + 1);
    if (count.get(key) > x) winners.add(x);
  }
  return winners.size;
}

module.exports = { winningPlayerCount };
