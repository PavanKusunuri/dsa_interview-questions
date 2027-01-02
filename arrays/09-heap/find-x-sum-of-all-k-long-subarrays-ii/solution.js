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
function findXSum(nums, k, x) {
  const count = new Map();
  const top = new Set();
  const small = new Heap((a, b) => a[0] - b[0] || a[1] - b[1]);
  const big = new Heap((a, b) => b[0] - a[0] || b[1] - a[1]);
  let total = 0;
  const change = (v, delta) => {
    const c = (count.get(v) ?? 0) + delta;
    count.set(v, c);
    if (top.has(v)) {
      total += delta * v;
      if (c) small.push([c, v]);
      else top.delete(v);
    } else if (c) big.push([c, v]);
  };
  const balance = () => {
    for (;;) {
      while (small.size && (!top.has(small.peek()[1]) || count.get(small.peek()[1]) !== small.peek()[0])) small.pop();
      while (big.size && (top.has(big.peek()[1]) || count.get(big.peek()[1]) !== big.peek()[0])) big.pop();
      if (!big.size) return;
      if (top.size === x) {
        const [c, v] = big.peek();
        const [low, value] = small.peek();
        if (c < low || (c === low && v < value)) return;
        small.pop();
        top.delete(value);
        total -= low * value;
        big.push([low, value]);
      } else {
        const [c, v] = big.pop();
        top.add(v);
        total += c * v;
        small.push([c, v]);
      }
    }
  };
  const result = [];
  nums.forEach((v, i) => {
    change(v, 1);
    if (i >= k) change(nums[i - k], -1);
    balance();
    if (i >= k - 1) result.push(total);
  });
  return result;
}

module.exports = { findXSum };
