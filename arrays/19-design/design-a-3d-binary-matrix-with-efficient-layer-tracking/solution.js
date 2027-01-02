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
class Matrix3D {
  constructor(n) {
    this.cells = new Set();
    this.count = new Array(n).fill(0);
    this.heap = new Heap((a, b) => b[0] - a[0] || b[1] - a[1]);
    this.heap.push([0, n - 1]);
  }

  change(x, step) {
    this.count[x] += step;
    this.heap.push([this.count[x], x]);
  }

  setCell(x, y, z) {
    const key = `${x},${y},${z}`;
    if (this.cells.has(key)) return;
    this.cells.add(key);
    this.change(x, 1);
  }

  unsetCell(x, y, z) {
    if (this.cells.delete(`${x},${y},${z}`)) this.change(x, -1);
  }

  largestMatrix() {
    while (this.heap.peek()[0] !== this.count[this.heap.peek()[1]]) this.heap.pop();
    return this.heap.peek()[1];
  }
}

module.exports = { Matrix3D };
