class TimeMap {
  constructor() {
    this.entries = new Map();
  }

  set(key, value, timestamp) {
    if (!this.entries.has(key)) this.entries.set(key, []);
    this.entries.get(key).push([timestamp, value]);
  }

  get(key, timestamp) {
    const list = this.entries.get(key) ?? [];
    let low = 0;
    let high = list.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (list[mid][0] <= timestamp) low = mid + 1;
      else high = mid;
    }
    return low ? list[low - 1][1] : '';
  }
}

module.exports = { TimeMap };
