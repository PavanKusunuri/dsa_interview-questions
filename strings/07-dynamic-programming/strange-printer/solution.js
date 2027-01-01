function strangePrinter(s) {
  const memo = new Map();
  const solve = (i, j) => {
    if (i > j) return 0;
    const key = i * s.length + j;
    if (memo.has(key)) return memo.get(key);
    let best = 1 + solve(i + 1, j);
    for (let k = i + 1; k <= j; k++) {
      if (s[k] === s[i]) best = Math.min(best, solve(i, k - 1) + solve(k + 1, j));
    }
    memo.set(key, best);
    return best;
  };
  return solve(0, s.length - 1);
}

module.exports = { strangePrinter };
