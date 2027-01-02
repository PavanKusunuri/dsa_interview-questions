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
function minTimeMaxPower(n, edges, power, cost, source, target) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, t] of edges) graph[u].push([v, t]);
  const spare = new Array(n).fill(-1);
  const heap = new Heap((a, b) => a[0] - b[0] || b[1] - a[1]);
  heap.push([0, power, source]);
  while (heap.size) {
    const [time, left, u] = heap.pop();
    if (left <= spare[u]) continue;
    spare[u] = left;
    if (u === target) return [time, left];
    if (left < cost[u]) continue;
    for (const [v, t] of graph[u]) if (left - cost[u] > spare[v]) heap.push([time + t, left - cost[u], v]);
  }
  return [-1, -1];
}

module.exports = { minTimeMaxPower };
