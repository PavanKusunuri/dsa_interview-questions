function maximizeSweetness(sweetness, k) {
  let low = 1;
  let high = Math.floor(sweetness.reduce((a, b) => a + b, 0) / (k + 1));
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    let pieces = 0;
    let total = 0;
    for (const x of sweetness) {
      total += x;
      if (total >= mid) {
        pieces++;
        total = 0;
      }
    }
    if (pieces > k) low = mid + 1;
    else high = mid - 1;
  }
  return high;
}

module.exports = { maximizeSweetness };
