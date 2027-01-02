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
function minOperations(nums, x, k) {
  const n = nums.length;
  const heaps = [new Heap((a, b) => nums[b] - nums[a]), new Heap((a, b) => nums[a] - nums[b])];
  const side = new Array(n);
  const size = [0, 0];
  const total = [0, 0];
  const costs = [];
  const clean = (where, limit) => {
    while (heaps[where].size && heaps[where].peek() <= limit) heaps[where].pop();
  };
  const add = (i, where) => {
    side[i] = where;
    size[where]++;
    total[where] += nums[i];
    heaps[where].push(i);
  };
  const move = (source, limit) => {
    const i = heaps[source].pop();
    size[source]--;
    total[source] -= nums[i];
    add(i, 1 - source);
    clean(source, limit);
  };
  for (let i = 0; i < n; i++) {
    const gone = i - x;
    clean(0, gone - 1);
    add(i, size[0] && nums[i] > nums[heaps[0].peek()] ? 1 : 0);
    if (gone >= 0) {
      size[side[gone]]--;
      total[side[gone]] -= nums[gone];
    }
    clean(0, gone);
    clean(1, gone);
    while (size[0] > size[1] + 1) move(0, gone);
    while (size[0] < size[1]) move(1, gone);
    if (i >= x - 1) {
      const median = nums[heaps[0].peek()];
      costs.push(median * size[0] - total[0] + total[1] - median * size[1]);
    }
  }
  let best = new Array(n + 1).fill(0);
  for (let round = 0; round < k; round++) {
    const grown = new Array(n + 1).fill(Infinity);
    for (let i = x; i <= n; i++) grown[i] = Math.min(grown[i - 1], best[i - x] + costs[i - x]);
    best = grown;
  }
  return best[n];
}

module.exports = { minOperations };
