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
function maxRemoval(nums, queries) {
  const ordered = [...queries].sort((a, b) => a[0] - b[0]);
  const available = new Heap((a, b) => b - a);
  const active = new Heap((a, b) => a - b);
  let taken = 0;
  let used = 0;
  for (let i = 0; i < nums.length; i++) {
    while (taken < ordered.length && ordered[taken][0] <= i) available.push(ordered[taken++][1]);
    while (active.size && active.peek() < i) active.pop();
    while (active.size < nums[i]) {
      if (!available.size || available.peek() < i) return -1;
      active.push(available.pop());
      used++;
    }
  }
  return queries.length - used;
}

module.exports = { maxRemoval };
