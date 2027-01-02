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
function minimumTime(n, edges, disappear) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, w] of edges) {
    graph[u].push([v, w]);
    graph[v].push([u, w]);
  }
  const best = new Array(n).fill(Infinity);
  best[0] = 0;
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, 0]);
  while (heap.size) {
    const [time, u] = heap.pop();
    if (time > best[u]) continue;
    for (const [v, w] of graph[u]) {
      if (time + w >= Math.min(best[v], disappear[v])) continue;
      best[v] = time + w;
      heap.push([best[v], v]);
    }
  }
  return best.map((t) => (t === Infinity ? -1 : t));
}

module.exports = { minimumTime };
