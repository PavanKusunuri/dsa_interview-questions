class FirstUnique {
  constructor(nums) {
    this.count = new Map();
    this.queue = [];
    this.head = 0;
    for (const x of nums) this.add(x);
  }

  showFirstUnique() {
    while (this.head < this.queue.length && this.count.get(this.queue[this.head]) > 1) this.head++;
    return this.head < this.queue.length ? this.queue[this.head] : -1;
  }

  add(value) {
    const times = (this.count.get(value) ?? 0) + 1;
    this.count.set(value, times);
    if (times === 1) this.queue.push(value);
  }
}

module.exports = { FirstUnique };
