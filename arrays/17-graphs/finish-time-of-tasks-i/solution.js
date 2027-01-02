function finishTime(n, edges, baseTime) {
  const children = Array.from({ length: n }, () => []);
  for (const [u, v] of edges) children[u].push(v);
  const order = [0];
  for (const node of order) order.push(...children[node]);
  const done = [...baseTime];
  for (let i = n - 1; i >= 0; i--) {
    const node = order[i];
    if (!children[node].length) continue;
    const times = children[node].map((c) => done[c]);
    const latest = times.reduce((a, b) => Math.max(a, b));
    const earliest = times.reduce((a, b) => Math.min(a, b));
    done[node] += 2 * latest - earliest;
  }
  return done[0];
}

module.exports = { finishTime };
