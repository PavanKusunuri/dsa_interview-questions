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
function eatenApples(apples, days) {
  const heap = new Heap((a, b) => a[0] - b[0]);
  let eaten = 0;
  for (let day = 0; day < apples.length || heap.size; day++) {
    if (day < apples.length && apples[day]) heap.push([day + days[day], apples[day]]);
    while (heap.size && (heap.peek()[0] <= day || !heap.peek()[1])) heap.pop();
    if (heap.size) {
      heap.peek()[1]--;
      eaten++;
    }
  }
  return eaten;
}

module.exports = { eatenApples };
