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
function smallestRange(nums) {
  const heap = new Heap((a, b) => a[0] - b[0]);
  let high = -Infinity;
  nums.forEach((row, i) => {
    heap.push([row[0], i, 0]);
    high = Math.max(high, row[0]);
  });
  let best = [-Infinity, Infinity];
  for (;;) {
    const [low, i, j] = heap.pop();
    if (high - low < best[1] - best[0]) best = [low, high];
    if (j + 1 === nums[i].length) return best;
    high = Math.max(high, nums[i][j + 1]);
    heap.push([nums[i][j + 1], i, j + 1]);
  }
}

module.exports = { smallestRange };
