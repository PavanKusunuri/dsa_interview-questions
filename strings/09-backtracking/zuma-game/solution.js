function findMinStep(board, hand) {
  const collapse = (b) => {
    let previous;
    do {
      previous = b;
      b = b.replace(/(.)\1{2,}/, '');
    } while (b !== previous);
    return b;
  };
  const memo = new Map();
  const dfs = (b, h) => {
    if (!b) return 0;
    const key = `${b}|${h}`;
    if (memo.has(key)) return memo.get(key);
    let best = Infinity;
    for (let i = 0; i < h.length; i++) {
      if (i && h[i - 1] === h[i]) continue;
      const ball = h[i];
      for (let j = 0; j <= b.length; j++) {
        if (j && b[j - 1] === ball) continue;
        const same = b[j] === ball;
        const split = j > 0 && j < b.length && b[j - 1] === b[j];
        if (same || split) {
          const next = collapse(b.slice(0, j) + ball + b.slice(j));
          best = Math.min(best, 1 + dfs(next, h.slice(0, i) + h.slice(i + 1)));
        }
      }
    }
    memo.set(key, best);
    return best;
  };
  const result = dfs(board, [...hand].sort().join(''));
  return result === Infinity ? -1 : result;
}

module.exports = { findMinStep };
