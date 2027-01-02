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
function minimumDifference(nums) {
  const n = nums.length / 3;
  const left = new Heap((a, b) => b - a);
  let total = 0;
  for (let i = 0; i < n; i++) {
    left.push(nums[i]);
    total += nums[i];
  }
  const smallest = [total];
  for (let i = n; i < 2 * n; i++) {
    left.push(nums[i]);
    total += nums[i] - left.pop();
    smallest.push(total);
  }
  const right = new Heap();
  total = 0;
  for (let i = 2 * n; i < 3 * n; i++) {
    right.push(nums[i]);
    total += nums[i];
  }
  let best = smallest[n] - total;
  for (let i = 2 * n - 1; i >= n; i--) {
    right.push(nums[i]);
    total += nums[i] - right.pop();
    best = Math.min(best, smallest[i - n] - total);
  }
  return best;
}

module.exports = { minimumDifference };
