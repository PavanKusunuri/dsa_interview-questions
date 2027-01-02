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
function isPossible(target) {
  if (target.length === 1) return target[0] === 1;
  let total = 0;
  const heap = new Heap((a, b) => b - a);
  for (const x of target) {
    total += x;
    heap.push(x);
  }
  while (heap.peek() > 1) {
    const big = heap.pop();
    const rest = total - big;
    if (rest === 1) return true;
    if (rest >= big || big % rest === 0) return false;
    const value = big % rest;
    total = rest + value;
    heap.push(value);
  }
  return true;
}

module.exports = { isPossible };
