function minimumCost(m, n, horizontalCut, verticalCut) {
  const cuts = [...horizontalCut.map((c) => [c, 0]), ...verticalCut.map((c) => [c, 1])].sort((a, b) => b[0] - a[0]);
  const pieces = [1, 1];
  let total = 0;
  for (const [cost, side] of cuts) {
    total += cost * pieces[1 - side];
    pieces[side]++;
  }
  return total;
}

module.exports = { minimumCost };
