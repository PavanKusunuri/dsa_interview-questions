function countPairs(coordinates, k) {
  const seen = new Map();
  let total = 0;
  for (const [x, y] of coordinates) {
    for (let a = 0; a <= k; a++) total += seen.get((x ^ a) * 2097152 + (y ^ (k - a))) ?? 0;
    const key = x * 2097152 + y;
    seen.set(key, (seen.get(key) ?? 0) + 1);
  }
  return total;
}

module.exports = { countPairs };
