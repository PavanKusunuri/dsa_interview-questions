function maxJumps(arr, d) {
  const best = new Array(arr.length).fill(1);
  const order = arr.map((_, i) => i).sort((a, b) => arr[a] - arr[b]);
  for (const i of order) {
    for (const step of [1, -1]) {
      for (let x = 1; x <= d; x++) {
        const j = i + step * x;
        if (j < 0 || j >= arr.length || arr[j] >= arr[i]) break;
        best[i] = Math.max(best[i], best[j] + 1);
      }
    }
  }
  return Math.max(...best);
}

module.exports = { maxJumps };
