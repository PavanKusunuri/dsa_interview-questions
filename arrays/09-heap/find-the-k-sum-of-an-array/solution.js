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
function kSum(nums, k) {
  const best = nums.reduce((total, x) => total + Math.max(x, 0), 0);
  const values = nums.map(Math.abs).sort((a, b) => a - b);
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([values[0], 0]);
  let taken = 0;
  for (let step = 1; step < k; step++) {
    const [sum, i] = heap.pop();
    taken = sum;
    if (i + 1 < values.length) {
      heap.push([sum + values[i + 1], i + 1]);
      heap.push([sum + values[i + 1] - values[i], i + 1]);
    }
  }
  return best - taken;
}

module.exports = { kSum };
