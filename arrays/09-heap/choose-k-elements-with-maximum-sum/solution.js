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
function findMaxSum(nums1, nums2, k) {
  const order = nums1.map((_, i) => i).sort((a, b) => nums1[a] - nums1[b]);
  const result = new Array(nums1.length).fill(0);
  const heap = new Heap((a, b) => a - b);
  let total = 0;
  for (let i = 0, j = 0; i < order.length; i = j) {
    while (j < order.length && nums1[order[j]] === nums1[order[i]]) result[order[j++]] = total;
    for (let t = i; t < j; t++) {
      heap.push(nums2[order[t]]);
      total += nums2[order[t]];
      if (heap.size > k) total -= heap.pop();
    }
  }
  return result;
}

module.exports = { findMaxSum };
