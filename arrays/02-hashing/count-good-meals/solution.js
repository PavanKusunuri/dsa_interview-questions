function countPairs(deliciousness) {
  const seen = new Map();
  let total = 0;
  for (const x of deliciousness) {
    for (let p = 0; p < 22; p++) total += seen.get((1 << p) - x) ?? 0;
    seen.set(x, (seen.get(x) ?? 0) + 1);
  }
  return total % 1000000007;
}

module.exports = { countPairs };
