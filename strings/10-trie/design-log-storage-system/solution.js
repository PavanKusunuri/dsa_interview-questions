class LogSystem {
  constructor() {
    this.logs = [];
  }

  put(logId, timestamp) {
    this.logs.push([logId, timestamp]);
  }

  retrieve(start, end, granularity) {
    const size = { Year: 4, Month: 7, Day: 10, Hour: 13, Minute: 16, Second: 19 }[granularity];
    const low = start.slice(0, size);
    const high = end.slice(0, size);
    return this.logs
      .filter(([, t]) => t.slice(0, size) >= low && t.slice(0, size) <= high)
      .map(([id]) => id);
  }
}

module.exports = { LogSystem };
