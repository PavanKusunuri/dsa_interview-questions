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
function findCrossingTime(n, k, time) {
  const round = (i) => time[i][0] + time[i][2];
  const order = time.map((_, i) => i).sort((a, b) => round(a) - round(b) || a - b);
  const left = new Heap((a, b) => b - a); // rank: higher is slower
  const right = new Heap((a, b) => b - a);
  for (let rank = 0; rank < k; rank++) left.push(rank);
  const picking = new Heap((a, b) => a[0] - b[0]);
  const putting = new Heap((a, b) => a[0] - b[0]);
  let now = 0;
  let unsent = n;
  let waiting = n;
  for (;;) {
    while (picking.size && picking.peek()[0] <= now) right.push(picking.pop()[1]);
    while (putting.size && putting.peek()[0] <= now) left.push(putting.pop()[1]);
    if (right.size) {
      const rank = right.pop();
      now += time[order[rank]][2];
      if (!--waiting) return now;
      putting.push([now + time[order[rank]][3], rank]);
    } else if (left.size && unsent) {
      const rank = left.pop();
      now += time[order[rank]][0];
      unsent--;
      picking.push([now + time[order[rank]][1], rank]);
    } else {
      let next = picking.size ? picking.peek()[0] : Infinity;
      if (putting.size && unsent) next = Math.min(next, putting.peek()[0]);
      now = next;
    }
  }
}

module.exports = { findCrossingTime };
