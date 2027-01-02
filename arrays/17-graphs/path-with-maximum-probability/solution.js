class Heap {
  constructor(compare = (a, b) => a - b) {
    this.items = [];
    this.compare = compare;
  }

  get size() {
    return this.items.length;
  }

  peek() {
    return this.items[0];
  }

  push(value) {
    const a = this.items;
    a.push(value);
    let i = a.length - 1;
    while (i > 0) {
      const parent = (i - 1) >> 1;
      if (this.compare(a[i], a[parent]) >= 0) break;
      [a[i], a[parent]] = [a[parent], a[i]];
      i = parent;
    }
  }

  pop() {
    const a = this.items;
    const top = a[0];
    const last = a.pop();
    if (a.length) {
      a[0] = last;
      let i = 0;
      for (;;) {
        let best = i;
        for (const child of [2 * i + 1, 2 * i + 2]) {
          if (child < a.length && this.compare(a[child], a[best]) < 0) best = child;
        }
        if (best === i) break;
        [a[i], a[best]] = [a[best], a[i]];
        i = best;
      }
    }
    return top;
  }
}
function maxProbability(n, edges, succProb, start_node, end_node) {
  const graph = Array.from({ length: n }, () => []);
  edges.forEach(([a, b], i) => {
    graph[a].push([b, succProb[i]]);
    graph[b].push([a, succProb[i]]);
  });
  const best = new Array(n).fill(0);
  best[start_node] = 1;
  const heap = new Heap((x, y) => y[0] - x[0]);
  heap.push([1, start_node]);
  while (heap.size) {
    const [p, node] = heap.pop();
    if (node === end_node) return p;
    if (p < best[node]) continue;
    for (const [other, edge] of graph[node]) {
      if (p * edge > best[other]) {
        best[other] = p * edge;
        heap.push([best[other], other]);
      }
    }
  }
  return 0;
}

module.exports = { maxProbability };
