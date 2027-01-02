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
function minCost(maxTime, edges, passingFees) {
  const n = passingFees.length;
  const graph = passingFees.map(() => []);
  for (const [a, b, t] of edges) {
    graph[a].push([b, t]);
    graph[b].push([a, t]);
  }
  const quickest = new Array(n).fill(Infinity);
  const heap = new Heap((x, y) => x[0] - y[0] || x[1] - y[1]);
  heap.push([passingFees[0], 0, 0]);
  while (heap.size) {
    const [fee, time, city] = heap.pop();
    if (city === n - 1) return fee;
    if (time >= quickest[city]) continue;
    quickest[city] = time;
    for (const [other, t] of graph[city]) {
      if (time + t <= maxTime && time + t < quickest[other]) heap.push([fee + passingFees[other], time + t, other]);
    }
  }
  return -1;
}

module.exports = { minCost };
