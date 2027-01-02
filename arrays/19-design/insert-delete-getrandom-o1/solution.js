class RandomizedSet {
  constructor() {
    this.values = [];
    this.index = new Map();
  }

  insert(val) {
    if (this.index.has(val)) return false;
    this.index.set(val, this.values.length);
    this.values.push(val);
    return true;
  }

  remove(val) {
    if (!this.index.has(val)) return false;
    const i = this.index.get(val);
    const last = this.values.pop();
    if (i < this.values.length) {
      this.values[i] = last;
      this.index.set(last, i);
    }
    this.index.delete(val);
    return true;
  }

  getRandom() {
    return this.values[Math.floor(Math.random() * this.values.length)];
  }
}

module.exports = { RandomizedSet };
