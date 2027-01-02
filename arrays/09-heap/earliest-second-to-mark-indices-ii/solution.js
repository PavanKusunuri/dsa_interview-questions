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
function earliestSecondToMarkIndices(nums, changeIndices) {
  const first = new Map();
  changeIndices.forEach((index, s) => first.has(index - 1) || first.set(index - 1, s));
  const everything = nums.reduce((a, b) => a + b, 0) + nums.length;
  const possible = (t) => {
    const heap = new Heap();
    let spare = 0;
    let saved = 0;
    for (let s = t - 1; s >= 0; s--) {
      const i = changeIndices[s] - 1;
      if (first.get(i) !== s || !nums[i]) {
        spare++;
        continue;
      }
      heap.push(nums[i]);
      saved += nums[i] + 1;
      if (spare) spare--;
      else {
        saved -= heap.pop() + 1;
        spare++;
      }
    }
    return spare >= everything - saved;
  };
  let low = 1;
  let high = changeIndices.length + 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (possible(mid)) high = mid;
    else low = mid + 1;
  }
  return low <= changeIndices.length ? low : -1;
}

module.exports = { earliestSecondToMarkIndices };
