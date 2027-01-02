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
function minTimeToReach(moveTime) {
  const n = moveTime.length;
  const m = moveTime[0].length;
  const best = moveTime.map((row) => row.map(() => Infinity));
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, 0, 0]);
  while (heap.size) {
    const [t, r, c] = heap.pop();
    if (r === n - 1 && c === m - 1) return t;
    if (t > best[r][c]) continue;
    const step = 1 + ((r + c) % 2);
    for (const [x, y] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (x < 0 || x >= n || y < 0 || y >= m) continue;
      const arrive = Math.max(t, moveTime[x][y]) + step;
      if (arrive < best[x][y]) {
        best[x][y] = arrive;
        heap.push([arrive, x, y]);
      }
    }
  }
}

module.exports = { minTimeToReach };
