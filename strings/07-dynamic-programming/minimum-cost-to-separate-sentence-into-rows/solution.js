function minimumCost(sentence, k) {
  const lengths = sentence.split(' ').map((w) => w.length);
  const n = lengths.length;
  const best = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let width = -1;
    best[i] = Infinity;
    for (let j = i; j < n; j++) {
      width += lengths[j] + 1;
      if (width > k) break;
      best[i] = Math.min(best[i], j === n - 1 ? 0 : (k - width) ** 2 + best[j + 1]);
    }
  }
  return best[0];
}

module.exports = { minimumCost };
