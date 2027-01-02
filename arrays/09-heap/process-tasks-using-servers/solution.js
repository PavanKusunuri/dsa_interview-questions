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
function assignTasks(servers, tasks) {
  const free = new Heap((a, b) => a[0] - b[0] || a[1] - b[1]);
  const busy = new Heap((a, b) => a[0] - b[0]);
  servers.forEach((w, i) => free.push([w, i]));
  let time = 0;
  return tasks.map((duration, j) => {
    time = Math.max(time, j);
    if (!free.size && busy.peek()[0] > time) time = busy.peek()[0];
    while (busy.size && busy.peek()[0] <= time) {
      const [, w, i] = busy.pop();
      free.push([w, i]);
    }
    const [w, i] = free.pop();
    busy.push([time + duration, w, i]);
    return i;
  });
}

module.exports = { assignTasks };
