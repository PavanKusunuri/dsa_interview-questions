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
function maximumSafenessFactor(grid) {
  const n = grid.length;
  const far = grid.map((row) => row.map((v) => (v ? 0 : -1)));
  const queue = [];
  grid.forEach((row, r) => row.forEach((v, c) => v && queue.push([r, c])));
  const around = (r, c) =>
    [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]].filter(([x, y]) => x >= 0 && x < n && y >= 0 && y < n);
  for (const [r, c] of queue) {
    for (const [x, y] of around(r, c)) {
      if (far[x][y] >= 0) continue;
      far[x][y] = far[r][c] + 1;
      queue.push([x, y]);
    }
  }
  const heap = new Heap((a, b) => b[0] - a[0]);
  heap.push([far[0][0], 0, 0]);
  const seen = new Set([0]);
  while (heap.size) {
    const [safe, r, c] = heap.pop();
    if (r === n - 1 && c === n - 1) return safe;
    for (const [x, y] of around(r, c)) {
      if (seen.has(x * n + y)) continue;
      seen.add(x * n + y);
      heap.push([Math.min(safe, far[x][y]), x, y]);
    }
  }
}

module.exports = { maximumSafenessFactor };
