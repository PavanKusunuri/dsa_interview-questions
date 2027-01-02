function maxSubarrays(n, conflictingPairs) {
  const starts = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of conflictingPairs) starts[Math.max(a, b)].push(Math.min(a, b));
  let first = 0;
  let second = 0;
  let total = 0;
  const gain = new Array(n + 1).fill(0);
  for (let right = 1; right <= n; right++) {
    for (const left of starts[right]) {
      if (left > first) [first, second] = [left, first];
      else if (left > second) second = left;
    }
    total += right - first;
    if (first) gain[first] += first - second;
  }
  return total + gain.reduce((a, b) => Math.max(a, b));
}

module.exports = { maxSubarrays };
