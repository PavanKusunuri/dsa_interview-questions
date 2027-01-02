function minFallingPathSum(grid) {
  let best = grid[0];
  for (let r = 1; r < grid.length; r++) {
    let first = 0;
    let second = Infinity;
    for (let c = 1; c < best.length; c++) if (best[c] < best[first]) first = c;
    for (let c = 0; c < best.length; c++) if (c !== first) second = Math.min(second, best[c]);
    const previous = best;
    best = grid[r].map((v, c) => v + (c === first ? second : previous[first]));
  }
  return Math.min(...best);
}

module.exports = { minFallingPathSum };
