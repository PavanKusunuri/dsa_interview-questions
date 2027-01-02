function maxAbsValExpr(arr1, arr2) {
  let best = 0;
  for (const [p, q] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    let high = -Infinity;
    let low = Infinity;
    for (let i = 0; i < arr1.length; i++) {
      const v = p * arr1[i] + q * arr2[i] + i;
      high = Math.max(high, v);
      low = Math.min(low, v);
    }
    best = Math.max(best, high - low);
  }
  return best;
}

module.exports = { maxAbsValExpr };
