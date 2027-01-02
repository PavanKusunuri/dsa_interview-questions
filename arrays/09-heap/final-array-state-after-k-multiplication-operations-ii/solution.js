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
const MOD = 1000000007;
// (a * b) % MOD without losing precision
const mulmod = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
function getFinalState(nums, k, multiplier) {
  if (multiplier === 1) return nums.map((x) => x % MOD);
  const order = (a, b) => a[0] - b[0] || a[1] - b[1];
  const heap = new Heap(order);
  nums.forEach((x, i) => heap.push([x, i]));
  const top = nums.reduce((a, b) => Math.max(a, b));
  while (k && heap.peek()[0] * multiplier <= top) {
    const [x, i] = heap.pop();
    heap.push([x * multiplier, i]);
    k--;
  }
  const rest = [];
  while (heap.size) rest.push(heap.pop());
  const full = Math.floor(k / nums.length);
  const extra = k % nums.length;
  const result = new Array(nums.length);
  rest.forEach(([x, i], rank) => {
    let value = x % MOD;
    let base = multiplier % MOD;
    for (let e = full + (rank < extra ? 1 : 0); e > 0; e = Math.floor(e / 2)) {
      if (e % 2) value = mulmod(value, base);
      base = mulmod(base, base);
    }
    result[i] = value;
  });
  return result;
}

module.exports = { getFinalState };
