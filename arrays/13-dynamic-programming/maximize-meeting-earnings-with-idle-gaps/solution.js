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
function maxEarnings(meetings) {
  const open = new Heap((a, b) => a[0] - b[0]);
  let ready = -Infinity;
  let best = -Infinity;
  for (const [start, end, revenue] of [...meetings].sort((a, b) => a[0] - b[0])) {
    while (open.size && open.peek()[0] <= start) ready = Math.max(ready, open.pop()[1]);
    const value = revenue - (end - start) + Math.max(-start, ready);
    open.push([end, value]);
    best = Math.max(best, value + end);
  }
  return best;
}

module.exports = { maxEarnings };
