function maximumTotalDamage(power) {
  const count = new Map();
  for (const x of power) count.set(x, (count.get(x) ?? 0) + 1);
  const values = [...count.keys()].sort((a, b) => a - b);
  const best = [0];
  let j = 0;
  for (const v of values) {
    while (values[j] < v - 2) j++;
    best.push(Math.max(best[best.length - 1], best[j] + v * count.get(v)));
  }
  return best[best.length - 1];
}

module.exports = { maximumTotalDamage };
