function shortestPath(n, edges, labels, k) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, cost] of edges) graph[u].push([v, cost]);
  const heap = [[0, 1, 0]];
  const less = (a, b) => a[0] < b[0] || (a[0] === b[0] && a[1] < b[1]);
  const swap = (i, j) => ([heap[i], heap[j]] = [heap[j], heap[i]]);
  const push = (item) => {
    heap.push(item);
    for (let i = heap.length - 1; i > 0 && less(heap[i], heap[(i - 1) >> 1]); i = (i - 1) >> 1) swap(i, (i - 1) >> 1);
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      heap[0] = last;
      for (let i = 0; ; ) {
        let small = i;
        for (const j of [2 * i + 1, 2 * i + 2]) if (j < heap.length && less(heap[j], heap[small])) small = j;
        if (small === i) break;
        swap(i, small);
        i = small;
      }
    }
    return top;
  };
  const shortestRun = new Array(n).fill(k + 1);
  while (heap.length) {
    const [distance, run, u] = pop();
    if (u === n - 1) return distance;
    if (run >= shortestRun[u]) continue;
    shortestRun[u] = run;
    for (const [v, cost] of graph[u]) {
      const newRun = labels[u] === labels[v] ? run + 1 : 1;
      if (newRun <= k && newRun < shortestRun[v]) push([distance + cost, newRun, v]);
    }
  }
  return -1;
}

module.exports = { shortestPath };
