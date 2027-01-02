class MyCalendar {
  constructor() {
    this.events = [];
  }

  book(startTime, endTime) {
    let low = 0;
    let high = this.events.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (this.events[mid][0] < startTime) low = mid + 1;
      else high = mid;
    }
    if (low && this.events[low - 1][1] > startTime) return false;
    if (low < this.events.length && this.events[low][0] < endTime) return false;
    this.events.splice(low, 0, [startTime, endTime]);
    return true;
  }
}

module.exports = { MyCalendar };
