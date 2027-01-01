class MapSum {
  constructor() {
    this.values = new Map();
    this.totals = new Map();
  }

  insert(key, value) {
    const delta = value - (this.values.get(key) ?? 0);
    this.values.set(key, value);
    for (let i = 1; i <= key.length; i++) {
      const prefix = key.slice(0, i);
      this.totals.set(prefix, (this.totals.get(prefix) ?? 0) + delta);
    }
  }

  sum(prefix) {
    return this.totals.get(prefix) ?? 0;
  }
}

module.exports = { MapSum };
