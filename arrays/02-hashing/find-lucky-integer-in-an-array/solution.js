function findLucky(arr) {
  const count = new Map();
  for (const x of arr) count.set(x, (count.get(x) ?? 0) + 1);
  let best = -1;
  for (const [x, c] of count) if (x === c) best = Math.max(best, x);
  return best;
}

module.exports = { findLucky };
