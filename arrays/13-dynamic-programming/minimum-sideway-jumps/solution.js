function minSideJumps(obstacles) {
  const cost = [1, 0, 1];
  for (const obstacle of obstacles) {
    if (obstacle) cost[obstacle - 1] = Infinity;
    const best = Math.min(...cost);
    for (let lane = 0; lane < 3; lane++) {
      if (lane !== obstacle - 1) cost[lane] = Math.min(cost[lane], best + 1);
    }
  }
  return Math.min(...cost);
}

module.exports = { minSideJumps };
