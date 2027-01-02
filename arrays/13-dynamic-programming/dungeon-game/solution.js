function calculateMinimumHP(dungeon) {
  const n = dungeon[0].length;
  const need = new Array(n + 1).fill(Infinity);
  need[n - 1] = 1;
  for (let r = dungeon.length - 1; r >= 0; r--) {
    for (let c = n - 1; c >= 0; c--) need[c] = Math.max(1, Math.min(need[c], need[c + 1]) - dungeon[r][c]);
  }
  return need[0];
}

module.exports = { calculateMinimumHP };
