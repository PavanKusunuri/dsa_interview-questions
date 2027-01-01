function wordWrapCost(words, k) {
  const n = words.length;
  const cost = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    let length = -1;
    let best = Infinity;
    for (let j = i; j < n; j++) {
      length += words[j].length + 1;
      if (length > k) break;
      best = Math.min(best, j === n - 1 ? 0 : (k - length) ** 2 + cost[j + 1]);
    }
    cost[i] = best;
  }
  return cost[0];
}

module.exports = { wordWrapCost };
