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
function shortestDistance(maze, start, destination) {
  const n = maze[0].length;
  const best = new Map([[start[0] * n + start[1], 0]]);
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, ...start]);
  while (heap.size) {
    const [d, r, c] = heap.pop();
    if (r === destination[0] && c === destination[1]) return d;
    if (d > best.get(r * n + c)) continue;
    for (const [dr, dc] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      let a = r;
      let b = c;
      let steps = d;
      while (maze[a + dr]?.[b + dc] === 0) {
        a += dr;
        b += dc;
        steps++;
      }
      if (steps >= (best.get(a * n + b) ?? Infinity)) continue;
      best.set(a * n + b, steps);
      heap.push([steps, a, b]);
    }
  }
  return -1;
}

module.exports = { shortestDistance };
