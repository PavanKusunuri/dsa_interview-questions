function minimumCostConvert(source, target, original, changed, cost) {
  const code = (c) => c.charCodeAt(0) - 97;
  const dist = Array.from({ length: 26 }, (_, i) =>
    Array.from({ length: 26 }, (_, j) => (i === j ? 0 : Infinity))
  );
  original.forEach((a, x) => {
    const i = code(a);
    const j = code(changed[x]);
    dist[i][j] = Math.min(dist[i][j], cost[x]);
  });
  for (let k = 0; k < 26; k++) {
    for (let i = 0; i < 26; i++) {
      for (let j = 0; j < 26; j++) dist[i][j] = Math.min(dist[i][j], dist[i][k] + dist[k][j]);
    }
  }
  let total = 0;
  for (let i = 0; i < source.length; i++) total += dist[code(source[i])][code(target[i])];
  return total === Infinity ? -1 : total;
}

module.exports = { minimumCostConvert };
