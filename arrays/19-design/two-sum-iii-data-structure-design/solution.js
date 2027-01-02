class TwoSum {
  constructor() {
    this.count = new Map();
  }

  add(number) {
    this.count.set(number, (this.count.get(number) ?? 0) + 1);
  }

  find(value) {
    for (const [x, times] of this.count) {
      if (this.count.has(value - x) && (value !== 2 * x || times > 1)) return true;
    }
    return false;
  }
}

module.exports = { TwoSum };
