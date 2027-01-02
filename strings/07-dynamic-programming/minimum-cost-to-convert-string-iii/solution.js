function minCost(source, target, rules, costs) {
  const n = source.length;
  const priced = rules.map(([pattern, replacement], i) => [pattern, replacement, costs[i] + pattern.split('*').length - 1]);
  const best = [0, ...new Array(n).fill(Infinity)];
  const fits = (pattern, i) => {
    for (let j = 0; j < pattern.length; j++) {
      if (pattern[j] !== '*' && pattern[j] !== source[i + j]) return false;
    }
    return true;
  };
  for (let i = 0; i < n; i++) {
    const here = best[i];
    if (here === Infinity) continue;
    if (source[i] === target[i]) best[i + 1] = Math.min(best[i + 1], here);
    for (const [pattern, replacement, cost] of priced) {
      const end = i + pattern.length;
      if (end <= n && here + cost < best[end] && target.startsWith(replacement, i) && fits(pattern, i)) {
        best[end] = here + cost;
      }
    }
  }
  return best[n] === Infinity ? -1 : best[n];
}

module.exports = { minCost };
