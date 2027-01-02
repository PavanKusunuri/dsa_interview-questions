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
class EventManager {
  constructor(events) {
    this.priority = new Map(events);
    this.heap = new Heap((a, b) => b[0] - a[0] || a[1] - b[1]);
    for (const [e, p] of events) this.heap.push([p, e]);
  }

  updatePriority(eventId, newPriority) {
    this.priority.set(eventId, newPriority);
    this.heap.push([newPriority, eventId]);
  }

  pollHighest() {
    while (this.heap.size) {
      const [p, e] = this.heap.pop();
      if (this.priority.get(e) !== p) continue;
      this.priority.delete(e);
      return e;
    }
    return -1;
  }
}

module.exports = { EventManager };
