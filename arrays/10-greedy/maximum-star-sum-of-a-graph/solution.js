function maxStarSum(vals, edges, k) {
  const near = vals.map(() => []);
  for (const [a, b] of edges) {
    if (vals[b] > 0) near[a].push(vals[b]);
    if (vals[a] > 0) near[b].push(vals[a]);
  }
  let best = -Infinity;
  vals.forEach((v, i) => {
    const chosen = near[i].sort((a, b) => b - a).slice(0, k);
    best = Math.max(best, chosen.reduce((total, x) => total + x, v));
  });
  return best;
}

module.exports = { maxStarSum };
