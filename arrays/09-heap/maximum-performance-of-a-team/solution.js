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
function maxPerformance(n, speed, efficiency, k) {
  const order = speed.map((s, i) => [efficiency[i], s]).sort((a, b) => b[0] - a[0]);
  const heap = new Heap();
  let total = 0;
  let best = 0n;
  for (const [e, s] of order) {
    heap.push(s);
    total += s;
    if (heap.size > k) total -= heap.pop();
    const value = BigInt(total) * BigInt(e);
    if (value > best) best = value;
  }
  return Number(best % 1000000007n);
}

module.exports = { maxPerformance };
