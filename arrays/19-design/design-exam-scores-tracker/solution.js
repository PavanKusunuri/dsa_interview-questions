class ExamTracker {
  constructor() {
    this.times = [];
    this.totals = [0n];
  }

  record(time, score) {
    this.times.push(time);
    this.totals.push(this.totals[this.totals.length - 1] + BigInt(score));
  }

  totalScore(startTime, endTime) {
    const firstAtLeast = (value) => {
      let low = 0;
      let high = this.times.length;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (this.times[mid] < value) low = mid + 1;
        else high = mid;
      }
      return low;
    };
    return Number(this.totals[firstAtLeast(endTime + 1)] - this.totals[firstAtLeast(startTime)]);
  }
}

module.exports = { ExamTracker };
