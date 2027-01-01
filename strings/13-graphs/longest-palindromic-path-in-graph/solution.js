function longestPalindromicPath(n, edges, label) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const key = (a, b, mask) => (mask * 16 + Math.min(a, b)) * 16 + Math.max(a, b);
  const odd = new Set();
  for (let i = 0; i < n; i++) odd.add(key(i, i, 1 << i));
  const even = new Set();
  for (const [a, b] of edges) if (label[a] === label[b]) even.add(key(a, b, (1 << a) | (1 << b)));
  let best = 1;
  for (let [size, frontier] of [[1, odd], [2, even]]) {
    for (; frontier.size; size += 2) {
      best = Math.max(best, size);
      const next = new Set();
      for (const state of frontier) {
        const v = state % 16;
        const u = Math.floor(state / 16) % 16;
        const mask = Math.floor(state / 256);
        for (const a of graph[u]) {
          if ((mask >> a) & 1) continue;
          for (const b of graph[v]) {
            if (b !== a && !((mask >> b) & 1) && label[a] === label[b]) {
              next.add(key(a, b, mask | (1 << a) | (1 << b)));
            }
          }
        }
      }
      frontier = next;
    }
  }
  return best;
}

module.exports = { longestPalindromicPath };
