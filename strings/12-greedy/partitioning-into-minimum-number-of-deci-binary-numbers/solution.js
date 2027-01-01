function minPartitions(n) {
  let best = 0;
  for (const c of n) best = Math.max(best, Number(c));
  return best;
}

module.exports = { minPartitions };
