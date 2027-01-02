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
function minCost(m, n, penalty) {
  const size = m * n;
  const best = new Array(2 * size).fill(Infinity);
  best[0] = 1;
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([1, 0]);
  while (heap.size) {
    const [d, state] = heap.pop();
    if (d > best[state]) continue;
    const parity = state % 2;
    const cell = (state - parity) / 2;
    if (cell === size - 1) return d;
    const i = Math.floor(cell / n);
    const j = cell % n;
    const wait = penalty[i][j];
    const moves = [[d + wait, cell]];
    for (const [a, b, forward] of [[i + 1, j, true], [i, j + 1, true], [i - 1, j, false], [i, j - 1, false]]) {
      if (a < 0 || a >= m || b < 0 || b >= n) continue;
      const extra = forward === (parity === 0) ? 0 : wait;
      moves.push([d + (a + 1) * (b + 1) + extra, a * n + b]);
    }
    for (const [cost, to] of moves) {
      const after = 2 * to + 1 - parity;
      if (cost < best[after]) {
        best[after] = cost;
        heap.push([cost, after]);
      }
    }
  }
}

module.exports = { minCost };
