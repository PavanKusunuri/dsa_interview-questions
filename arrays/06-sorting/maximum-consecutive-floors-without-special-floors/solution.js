function maxConsecutive(bottom, top, special) {
  const floors = [bottom - 1, ...[...special].sort((a, b) => a - b), top + 1];
  let best = 0;
  for (let i = 1; i < floors.length; i++) best = Math.max(best, floors[i] - floors[i - 1] - 1);
  return best;
}

module.exports = { maxConsecutive };
