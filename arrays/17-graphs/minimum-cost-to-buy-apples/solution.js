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
function minCost(n, roads, appleCost, k) {
  const graph = Array.from({ length: n }, () => []);
  for (const [a, b, cost] of roads) {
    graph[a - 1].push([b - 1, cost * (k + 1)]);
    graph[b - 1].push([a - 1, cost * (k + 1)]);
  }
  const best = [...appleCost];
  const heap = new Heap((a, b) => a[0] - b[0]);
  best.forEach((c, i) => heap.push([c, i]));
  while (heap.size) {
    const [total, node] = heap.pop();
    if (total > best[node]) continue;
    for (const [other, weight] of graph[node]) {
      if (total + weight >= best[other]) continue;
      best[other] = total + weight;
      heap.push([best[other], other]);
    }
  }
  return best;
}

module.exports = { minCost };
