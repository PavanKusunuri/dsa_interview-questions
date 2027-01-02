function stoneGameVII(stones) {
  const n = stones.length;
  const prefix = [0];
  for (const x of stones) prefix.push(prefix[prefix.length - 1] + x);
  const best = new Array(n).fill(0);
  for (let i = n - 2; i >= 0; i--) {
    for (let j = i + 1; j < n; j++) {
      best[j] = Math.max(prefix[j + 1] - prefix[i + 1] - best[j], prefix[j] - prefix[i] - best[j - 1]);
    }
  }
  return best[n - 1];
}

module.exports = { stoneGameVII };
