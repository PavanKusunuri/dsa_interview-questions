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
function totalCost(costs, k, candidates) {
  let i = 0;
  let j = costs.length - 1;
  const front = new Heap();
  const back = new Heap();
  let total = 0;
  for (let session = 0; session < k; session++) {
    while (front.size < candidates && i <= j) front.push(costs[i++]);
    while (back.size < candidates && i <= j) back.push(costs[j--]);
    total += front.size && (!back.size || front.peek() <= back.peek()) ? front.pop() : back.pop();
  }
  return total;
}

module.exports = { totalCost };
