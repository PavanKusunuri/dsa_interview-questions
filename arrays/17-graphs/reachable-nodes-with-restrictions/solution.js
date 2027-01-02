function reachableNodes(n, edges, restricted) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b] of edges) {
    graph[a].push(b);
    graph[b].push(a);
  }
  const seen = new Set([...restricted, 0]);
  const stack = [0];
  let count = 0;
  while (stack.length) {
    const node = stack.pop();
    count++;
    for (const other of graph[node]) {
      if (!seen.has(other)) {
        seen.add(other);
        stack.push(other);
      }
    }
  }
  return count;
}

module.exports = { reachableNodes };
