function lenLongestFibSubseq(arr) {
  const index = new Map(arr.map((x, i) => [x, i]));
  const n = arr.length;
  const length = new Map();
  let best = 0;
  for (let k = 0; k < n; k++) {
    for (let j = 0; j < k; j++) {
      const i = index.get(arr[k] - arr[j]);
      if (i === undefined || i >= j) continue;
      const size = (length.get(i * n + j) ?? 2) + 1;
      length.set(j * n + k, size);
      best = Math.max(best, size);
    }
  }
  return best;
}

module.exports = { lenLongestFibSubseq };
