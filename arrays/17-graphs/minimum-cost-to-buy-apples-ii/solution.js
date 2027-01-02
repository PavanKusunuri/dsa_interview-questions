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
function minCost(n, prices, roads) {
  const graph = Array.from({ length: n }, () => []);
  for (const [u, v, cost, tax] of roads) {
    graph[u].push([v, cost, cost * tax]);
    graph[v].push([u, cost, cost * tax]);
  }
  const shortest = (start, loaded, limit) => {
    const distance = new Map([[start, 0]]);
    const heap = new Heap((a, b) => a[0] - b[0]);
    heap.push([0, start]);
    while (heap.size) {
      const [d, u] = heap.pop();
      if (d > distance.get(u)) continue;
      for (const [v, empty, full] of graph[u]) {
        const through = d + (loaded ? full : empty);
        if (through < Math.min(limit, distance.get(v) ?? Infinity)) {
          distance.set(v, through);
          heap.push([through, v]);
        }
      }
    }
    return distance;
  };
  return prices.map((price, i) => {
    const out = shortest(i, false, price);
    const home = shortest(i, true, price);
    let best = price;
    for (const [j, d] of out) if (home.has(j)) best = Math.min(best, prices[j] + d + home.get(j));
    return best;
  });
}

module.exports = { minCost };
