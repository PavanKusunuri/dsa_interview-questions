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
// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
function busiestServers(k, arrival, load) {
  const free = Array.from({ length: k }, (_, i) => i);
  const busy = new Heap((a, b) => a[0] - b[0]);
  const count = new Array(k).fill(0);
  arrival.forEach((start, i) => {
    while (busy.size && busy.peek()[0] <= start) {
      const server = busy.pop()[1];
      free.splice(lowerBound(free, server), 0, server);
    }
    if (!free.length) return;
    let at = lowerBound(free, i % k);
    if (at === free.length) at = 0;
    const [server] = free.splice(at, 1);
    count[server]++;
    busy.push([start + load[i], server]);
  });
  const top = Math.max(...count);
  return count.map((_, s) => s).filter((s) => count[s] === top);
}

module.exports = { busiestServers };
