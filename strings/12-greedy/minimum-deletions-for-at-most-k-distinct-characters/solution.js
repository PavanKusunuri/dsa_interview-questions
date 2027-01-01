function minDeletionForDistinct(s, k) {
  const count = {};
  for (const c of s) count[c] = (count[c] ?? 0) + 1;
  const counts = Object.values(count).sort((a, b) => a - b);
  return counts.slice(0, Math.max(0, counts.length - k)).reduce((a, b) => a + b, 0);
}

module.exports = { minDeletionForDistinct };
