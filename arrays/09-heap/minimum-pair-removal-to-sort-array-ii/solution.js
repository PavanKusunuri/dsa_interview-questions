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
function minimumPairRemoval(nums) {
  const a = [...nums];
  const n = a.length;
  const following = a.map((_, i) => i + 1);
  const previous = a.map((_, i) => i - 1);
  const alive = new Array(n).fill(true);
  const heap = new Heap((x, y) => x[0] - y[0] || x[1] - y[1]);
  let bad = 0;
  for (let i = 0; i + 1 < n; i++) {
    heap.push([a[i] + a[i + 1], i]);
    if (a[i] > a[i + 1]) bad++;
  }
  let operations = 0;
  while (bad) {
    const [total, i] = heap.pop();
    const j = alive[i] ? following[i] : n;
    if (j >= n || a[i] + a[j] !== total) continue;
    const p = previous[i];
    const q = following[j];
    if (a[i] > a[j]) bad--;
    if (p >= 0 && a[p] > a[i]) bad--;
    if (q < n && a[j] > a[q]) bad--;
    a[i] = total;
    alive[j] = false;
    following[i] = q;
    if (q < n) {
      previous[q] = i;
      if (a[i] > a[q]) bad++;
      heap.push([a[i] + a[q], i]);
    }
    if (p >= 0) {
      if (a[p] > a[i]) bad++;
      heap.push([a[p] + a[i], p]);
    }
    operations++;
  }
  return operations;
}

module.exports = { minimumPairRemoval };
