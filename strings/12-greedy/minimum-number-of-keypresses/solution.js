function minimumKeypresses(s) {
  const count = new Map();
  for (const c of s) count.set(c, (count.get(c) ?? 0) + 1);
  return [...count.values()].sort((a, b) => b - a).reduce((t, v, i) => t + v * (Math.floor(i / 9) + 1), 0);
}

module.exports = { minimumKeypresses };
