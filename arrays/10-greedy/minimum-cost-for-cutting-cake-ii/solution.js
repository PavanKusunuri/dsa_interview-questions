function minimumCost(m, n, horizontalCut, verticalCut) {
  const h = [...horizontalCut].sort((a, b) => b - a);
  const v = [...verticalCut].sort((a, b) => b - a);
  let i = 0;
  let j = 0;
  let total = 0;
  while (i < h.length || j < v.length) {
    if (j === v.length || (i < h.length && h[i] >= v[j])) total += h[i++] * (j + 1);
    else total += v[j++] * (i + 1);
  }
  return total;
}

module.exports = { minimumCost };
