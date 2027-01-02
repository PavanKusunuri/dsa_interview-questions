function maxProfitAssignment(difficulty, profit, worker) {
  const jobs = difficulty.map((d, i) => [d, profit[i]]).sort((a, b) => a[0] - b[0]);
  let total = 0;
  let best = 0;
  let i = 0;
  for (const ability of [...worker].sort((a, b) => a - b)) {
    while (i < jobs.length && jobs[i][0] <= ability) best = Math.max(best, jobs[i++][1]);
    total += best;
  }
  return total;
}

module.exports = { maxProfitAssignment };
