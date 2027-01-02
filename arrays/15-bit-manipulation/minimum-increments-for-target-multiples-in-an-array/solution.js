const gcd = (a, b) => (b ? gcd(b, a % b) : a);
function minimumIncrements(nums, target) {
  const full = (1 << target.length) - 1;
  const multiple = new Array(full + 1).fill(1);
  for (let mask = 1; mask <= full; mask++) {
    multiple[mask] = target.reduce((m, t, i) => ((mask >> i) & 1 ? (m / gcd(m, t)) * t : m), 1);
  }
  let best = new Array(full + 1).fill(Infinity);
  best[0] = 0;
  for (const x of nums) {
    const cost = multiple.map((m) => (m - (x % m)) % m);
    const grown = [...best];
    for (let mask = 0; mask <= full; mask++) {
      const rest = full & ~mask;
      for (let part = rest; part > 0; part = (part - 1) & rest) {
        grown[mask | part] = Math.min(grown[mask | part], best[mask] + cost[part]);
      }
    }
    best = grown;
  }
  return best[full];
}

module.exports = { minimumIncrements };
