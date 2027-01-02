function maximumDetonation(bombs) {
  const graph = bombs.map(([x, y, r]) =>
    bombs.flatMap(([x2, y2], j) => ((x - x2) ** 2 + (y - y2) ** 2 <= r * r ? [j] : []))
  );
  let best = 0;
  for (let start = 0; start < bombs.length; start++) {
    const seen = new Set([start]);
    const stack = [start];
    while (stack.length) {
      for (const j of graph[stack.pop()]) {
        if (!seen.has(j)) {
          seen.add(j);
          stack.push(j);
        }
      }
    }
    best = Math.max(best, seen.size);
  }
  return best;
}

module.exports = { maximumDetonation };
