class RandomizedCollection {
  constructor() {
    this.values = [];
    this.at = new Map();
  }

  insert(val) {
    if (!this.at.has(val)) this.at.set(val, new Set());
    const places = this.at.get(val);
    const fresh = places.size === 0;
    places.add(this.values.length);
    this.values.push(val);
    return fresh;
  }

  remove(val) {
    const places = this.at.get(val);
    if (!places?.size) return false;
    const hole = places.values().next().value;
    places.delete(hole);
    const last = this.values.pop();
    if (hole < this.values.length) {
      this.values[hole] = last;
      this.at.get(last).delete(this.values.length);
      this.at.get(last).add(hole);
    }
    return true;
  }

  getRandom() {
    return this.values[Math.floor(Math.random() * this.values.length)];
  }
}

module.exports = { RandomizedCollection };
