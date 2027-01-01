class TweetCounts {
  constructor() {
    this.times = new Map();
  }

  lowerBound(list, value) {
    let low = 0;
    let high = list.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (list[mid] < value) low = mid + 1;
      else high = mid;
    }
    return low;
  }

  recordTweet(name, time) {
    if (!this.times.has(name)) this.times.set(name, []);
    const list = this.times.get(name);
    list.splice(this.lowerBound(list, time), 0, time);
  }

  getTweetCountsPerFrequency(freq, name, start, end) {
    const size = { minute: 60, hour: 3600, day: 86400 }[freq];
    const list = this.times.get(name) ?? [];
    const result = [];
    for (let t = start; t <= end; t += size) {
      result.push(this.lowerBound(list, Math.min(t + size, end + 1)) - this.lowerBound(list, t));
    }
    return result;
  }
}

module.exports = { TweetCounts };
