function stoneGameII(piles) {
  const n = piles.length;
  const suffix = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + piles[i];
  const memo = new Map();
  const best = (i, m) => {
    if (i + 2 * m >= n) return suffix[i];
    const key = i * 256 + m;
    if (memo.has(key)) return memo.get(key);
    let opponent = Infinity;
    for (let x = 1; x <= 2 * m; x++) opponent = Math.min(opponent, best(i + x, Math.max(m, x)));
    memo.set(key, suffix[i] - opponent);
    return suffix[i] - opponent;
  };
  return best(0, 1);
}

module.exports = { stoneGameII };
