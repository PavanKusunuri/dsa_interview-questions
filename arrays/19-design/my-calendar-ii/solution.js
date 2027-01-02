class MyCalendarTwo {
  constructor() {
    this.once = [];
    this.twice = [];
  }

  book(startTime, endTime) {
    const overlaps = ([s, e]) => startTime < e && s < endTime;
    if (this.twice.some(overlaps)) return false;
    for (const [s, e] of this.once.filter(overlaps)) this.twice.push([Math.max(s, startTime), Math.min(e, endTime)]);
    this.once.push([startTime, endTime]);
    return true;
  }
}

module.exports = { MyCalendarTwo };
