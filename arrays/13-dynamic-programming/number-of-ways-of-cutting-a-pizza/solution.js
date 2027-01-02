function ways(pizza, k) {
  const MOD = 1000000007;
  const rows = pizza.length;
  const cols = pizza[0].length;
  const apples = Array.from({ length: rows + 1 }, () => new Array(cols + 1).fill(0));
  for (let r = rows - 1; r >= 0; r--) {
    for (let c = cols - 1; c >= 0; c--) {
      apples[r][c] = (pizza[r][c] === 'A' ? 1 : 0) + apples[r + 1][c] + apples[r][c + 1] - apples[r + 1][c + 1];
    }
  }
  const memo = new Map();
  const count = (r, c, pieces) => {
    if (pieces === 1) return apples[r][c] > 0 ? 1 : 0;
    const key = (r * cols + c) * 11 + pieces;
    if (memo.has(key)) return memo.get(key);
    let total = 0;
    for (let i = r + 1; i < rows; i++) if (apples[r][c] > apples[i][c]) total = (total + count(i, c, pieces - 1)) % MOD;
    for (let j = c + 1; j < cols; j++) if (apples[r][c] > apples[r][j]) total = (total + count(r, j, pieces - 1)) % MOD;
    memo.set(key, total);
    return total;
  };
  return count(0, 0, k);
}

module.exports = { ways };
