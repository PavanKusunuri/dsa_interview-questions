function maxCollectedFruits(fruits) {
  const n = fruits.length;
  const side = (at) => {
    let best = new Array(n + 1).fill(-Infinity);
    best[n - 1] = at(0, n - 1);
    for (let r = 1; r < n - 1; r++) {
      const row = new Array(n + 1).fill(-Infinity);
      for (let c = Math.max(r + 1, n - 1 - r); c < n; c++) row[c] = at(r, c) + Math.max(best[c - 1], best[c], best[c + 1]);
      best = row;
    }
    return best[n - 1];
  };
  const diagonal = fruits.reduce((total, row, i) => total + row[i], 0);
  return diagonal + side((r, c) => fruits[r][c]) + side((r, c) => fruits[c][r]);
}

module.exports = { maxCollectedFruits };
