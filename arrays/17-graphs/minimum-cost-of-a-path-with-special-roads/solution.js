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
function minimumCost(start, target, specialRoads) {
  const best = new Map();
  let answer = Infinity;
  const heap = new Heap((a, b) => a[0] - b[0]);
  heap.push([0, start[0], start[1]]);
  while (heap.size) {
    const [cost, x, y] = heap.pop();
    if (cost > (best.get(`${x},${y}`) ?? Infinity)) continue;
    answer = Math.min(answer, cost + Math.abs(target[0] - x) + Math.abs(target[1] - y));
    for (const [x1, y1, x2, y2, fee] of specialRoads) {
      const next = cost + Math.abs(x1 - x) + Math.abs(y1 - y) + fee;
      if (next < (best.get(`${x2},${y2}`) ?? Infinity)) {
        best.set(`${x2},${y2}`, next);
        heap.push([next, x2, y2]);
      }
    }
  }
  return answer;
}

module.exports = { minimumCost };
