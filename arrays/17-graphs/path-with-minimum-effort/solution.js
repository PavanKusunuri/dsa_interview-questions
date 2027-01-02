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
function minimumEffortPath(heights) {
  const rows = heights.length;
  const cols = heights[0].length;
  const best = new Array(rows * cols).fill(Infinity);
  best[0] = 0;
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, 0, 0]);
  while (heap.size) {
    const [effort, r, c] = heap.pop();
    if (r === rows - 1 && c === cols - 1) return effort;
    for (const [i, j] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (i < 0 || i >= rows || j < 0 || j >= cols) continue;
      const cost = Math.max(effort, Math.abs(heights[i][j] - heights[r][c]));
      if (cost < best[i * cols + j]) {
        best[i * cols + j] = cost;
        heap.push([cost, i, j]);
      }
    }
  }
}

module.exports = { minimumEffortPath };
