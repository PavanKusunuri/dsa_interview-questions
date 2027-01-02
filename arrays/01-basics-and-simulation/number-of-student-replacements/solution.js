function totalReplacements(ranks) {
  let best = ranks[0];
  let count = 0;
  for (const r of ranks) {
    if (r < best) {
      best = r;
      count++;
    }
  }
  return count;
}

module.exports = { totalReplacements };
