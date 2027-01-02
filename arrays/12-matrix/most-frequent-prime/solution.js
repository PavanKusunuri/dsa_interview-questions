function mostFrequentPrime(mat) {
  const rows = mat.length;
  const cols = mat[0].length;
  const count = new Map();
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      for (const dr of [-1, 0, 1]) {
        for (const dc of [-1, 0, 1]) {
          if (!dr && !dc) continue;
          let value = mat[r][c];
          for (let x = r + dr, y = c + dc; x >= 0 && x < rows && y >= 0 && y < cols; x += dr, y += dc) {
            value = value * 10 + mat[x][y];
            count.set(value, (count.get(value) ?? 0) + 1);
          }
        }
      }
    }
  }
  const isPrime = (v) => {
    for (let d = 2; d * d <= v; d++) if (v % d === 0) return false;
    return true;
  };
  let best = -1;
  let times = 0;
  for (const [v, n] of count) {
    if ((n > times || (n === times && v > best)) && isPrime(v)) [best, times] = [v, n];
  }
  return best;
}

module.exports = { mostFrequentPrime };
