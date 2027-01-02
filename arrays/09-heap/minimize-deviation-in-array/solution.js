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
function minimumDeviation(nums) {
  const heap = new Heap((a, b) => b - a);
  let low = Infinity;
  for (const x of nums) {
    const value = x % 2 ? x * 2 : x;
    heap.push(value);
    low = Math.min(low, value);
  }
  let best = Infinity;
  for (;;) {
    const top = heap.pop();
    best = Math.min(best, top - low);
    if (top % 2) return best;
    heap.push(top / 2);
    low = Math.min(low, top / 2);
  }
}

module.exports = { minimumDeviation };
