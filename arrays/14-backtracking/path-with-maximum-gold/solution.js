function getMaximumGold(grid) {
  const dig = (r, c) => {
    const gold = grid[r]?.[c];
    if (!gold) return 0;
    grid[r][c] = 0;
    const best = Math.max(dig(r + 1, c), dig(r - 1, c), dig(r, c + 1), dig(r, c - 1));
    grid[r][c] = gold;
    return gold + best;
  };
  let best = 0;
  for (let r = 0; r < grid.length; r++) {
    for (let c = 0; c < grid[0].length; c++) best = Math.max(best, dig(r, c));
  }
  return best;
}

module.exports = { getMaximumGold };
