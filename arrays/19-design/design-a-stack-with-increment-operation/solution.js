class CustomStack {
  constructor(maxSize) {
    this.maxSize = maxSize;
    this.items = [];
    this.extra = [];
  }

  push(x) {
    if (this.items.length < this.maxSize) {
      this.items.push(x);
      this.extra.push(0);
    }
  }

  pop() {
    if (!this.items.length) return -1;
    const add = this.extra.pop();
    if (this.extra.length) this.extra[this.extra.length - 1] += add;
    return this.items.pop() + add;
  }

  increment(k, val) {
    const top = Math.min(k, this.items.length);
    if (top) this.extra[top - 1] += val;
  }
}

module.exports = { CustomStack };
