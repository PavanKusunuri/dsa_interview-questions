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
function smallestChair(times, targetFriend) {
  const order = times.map((_, i) => i).sort((a, b) => times[a][0] - times[b][0]);
  const free = new Heap();
  const busy = new Heap((a, b) => a[0] - b[0]);
  let used = 0;
  for (const i of order) {
    const [arrival, leaving] = times[i];
    while (busy.size && busy.peek()[0] <= arrival) free.push(busy.pop()[1]);
    const chair = free.size ? free.pop() : used++;
    if (i === targetFriend) return chair;
    busy.push([leaving, chair]);
  }
  return -1;
}

module.exports = { smallestChair };
