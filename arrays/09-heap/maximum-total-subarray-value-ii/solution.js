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
function maxTotalValue(nums, k) {
  const n = nums.length;
  const high = [nums];
  const low = [nums];
  for (let step = 1; 2 * step <= n; step *= 2) {
    const a = high[high.length - 1];
    const b = low[low.length - 1];
    high.push(a.slice(step).map((x, i) => Math.max(x, a[i])));
    low.push(b.slice(step).map((x, i) => Math.min(x, b[i])));
  }
  const value = (l, r) => {
    const level = 31 - Math.clz32(r - l + 1);
    const other = r - (1 << level) + 1;
    return Math.max(high[level][l], high[level][other]) - Math.min(low[level][l], low[level][other]);
  };
  const heap = new Heap((a, b) => b[0] - a[0]);
  for (let l = 0; l < n; l++) heap.push([value(l, n - 1), l, n - 1]);
  let total = 0;
  for (let i = 0; i < k; i++) {
    const [v, l, r] = heap.pop();
    total += v;
    if (r > l) heap.push([value(l, r - 1), l, r - 1]);
  }
  return total;
}

module.exports = { maxTotalValue };
