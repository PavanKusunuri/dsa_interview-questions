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
function mostBooked(n, meetings) {
  const free = new Heap();
  for (let room = 0; room < n; room++) free.push(room);
  const busy = new Heap((a, b) => a[0] - b[0] || a[1] - b[1]);
  const used = new Array(n).fill(0);
  for (let [start, end] of [...meetings].sort((a, b) => a[0] - b[0])) {
    while (busy.size && busy.peek()[0] <= start) free.push(busy.pop()[1]);
    let room;
    if (free.size) room = free.pop();
    else {
      const [finish, waiting] = busy.pop();
      room = waiting;
      end += finish - start;
    }
    used[room]++;
    busy.push([end, room]);
  }
  return used.indexOf(Math.max(...used));
}

module.exports = { mostBooked };
