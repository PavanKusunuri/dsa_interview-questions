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
function getNumberOfBacklogOrders(orders) {
  const buys = new Heap((a, b) => b[0] - a[0]);
  const sells = new Heap((a, b) => a[0] - b[0]);
  for (let [price, amount, kind] of orders) {
    const other = kind ? buys : sells;
    const matches = () => (kind ? other.peek()[0] >= price : other.peek()[0] <= price);
    while (amount && other.size && matches()) {
      const used = Math.min(amount, other.peek()[1]);
      amount -= used;
      other.peek()[1] -= used;
      if (!other.peek()[1]) other.pop();
    }
    if (amount) (kind ? sells : buys).push([price, amount]);
  }
  let total = 0;
  for (const heap of [buys, sells]) while (heap.size) total += heap.pop()[1];
  return total % 1000000007;
}

module.exports = { getNumberOfBacklogOrders };
