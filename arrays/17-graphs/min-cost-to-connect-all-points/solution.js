function minCostConnectPoints(points) {
  const cost = new Map(points.map((_, i) => [i, i === 0 ? 0 : Infinity]));
  let total = 0;
  while (cost.size) {
    let next = -1;
    for (const [i, value] of cost) if (next < 0 || value < cost.get(next)) next = i;
    total += cost.get(next);
    cost.delete(next);
    const [x, y] = points[next];
    for (const [j, value] of cost) {
      cost.set(j, Math.min(value, Math.abs(points[j][0] - x) + Math.abs(points[j][1] - y)));
    }
  }
  return total;
}

module.exports = { minCostConnectPoints };
