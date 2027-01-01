function largestPathValue(colors, edges) {
  const n = colors.length;
  const graph = Array.from({ length: n }, () => []);
  const indegree = new Array(n).fill(0);
  for (const [a, b] of edges) {
    graph[a].push(b);
    indegree[b]++;
  }
  const count = Array.from({ length: n }, () => new Int32Array(26));
  const queue = [];
  for (let i = 0; i < n; i++) if (!indegree[i]) queue.push(i);
  let best = 0;
  for (let head = 0; head < queue.length; head++) {
    const node = queue[head];
    const c = colors.charCodeAt(node) - 97;
    best = Math.max(best, ++count[node][c]);
    for (const next of graph[node]) {
      for (let k = 0; k < 26; k++) count[next][k] = Math.max(count[next][k], count[node][k]);
      if (--indegree[next] === 0) queue.push(next);
    }
  }
  return queue.length === n ? best : -1;
}

module.exports = { largestPathValue };
