function findLeastNumOfUniqueInts(arr, k) {
  const count = new Map();
  for (const x of arr) count.set(x, (count.get(x) ?? 0) + 1);
  const counts = [...count.values()].sort((a, b) => a - b);
  for (let i = 0; i < counts.length; i++) {
    if (k < counts[i]) return counts.length - i;
    k -= counts[i];
  }
  return 0;
}

module.exports = { findLeastNumOfUniqueInts };
