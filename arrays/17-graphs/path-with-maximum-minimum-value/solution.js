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
function maximumMinimumPath(grid) {
  const m = grid.length;
  const n = grid[0].length;
  const heap = new Heap((a, b) => b[0] - a[0]);
  heap.push([grid[0][0], 0, 0]);
  const seen = new Set([0]);
  let score = grid[0][0];
  while (heap.size) {
    const [value, r, c] = heap.pop();
    score = Math.min(score, value);
    if (r === m - 1 && c === n - 1) return score;
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (a < 0 || b < 0 || a >= m || b >= n || seen.has(a * n + b)) continue;
      seen.add(a * n + b);
      heap.push([grid[a][b], a, b]);
    }
  }
}

module.exports = { maximumMinimumPath };
