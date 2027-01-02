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
function minTime(n, k, m, time, mul) {
  const full = (1 << n) - 1;
  const longest = new Array(1 << n).fill(0);
  const size = new Array(1 << n).fill(0);
  for (let mask = 1; mask <= full; mask++) {
    const low = 31 - Math.clz32(mask & -mask);
    longest[mask] = Math.max(longest[mask & (mask - 1)], time[low]);
    size[mask] = size[mask & (mask - 1)] + 1;
  }
  const best = new Array((1 << n) * m * 2).fill(Infinity);
  const heap = new Heap((a, b) => a[0] - b[0]);
  best[full * m * 2] = 0;
  heap.push([0, full, 0, 0]);
  while (heap.size) {
    const [t, mask, stage, side] = heap.pop();
    if (mask === 0) return t;
    if (t > best[(mask * m + stage) * 2 + side]) continue;
    const moves = [];
    if (side === 0) {
      for (let group = mask; group; group = (group - 1) & mask) {
        if (size[group] <= k) moves.push([longest[group], mask ^ group]);
      }
    } else {
      for (let i = 0; i < n; i++) if (!((mask >> i) & 1)) moves.push([time[i], mask | (1 << i)]);
    }
    for (const [slowest, after] of moves) {
      const d = slowest * mul[stage];
      const next = (stage + Math.floor(d)) % m;
      const turned = after ? side ^ 1 : 0;
      const key = (after * m + next) * 2 + turned;
      if (t + d < best[key]) {
        best[key] = t + d;
        heap.push([t + d, after, next, turned]);
      }
    }
  }
  return -1;
}

module.exports = { minTime };
