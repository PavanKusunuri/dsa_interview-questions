class RLEIterator {
  constructor(encoding) {
    this.runs = [...encoding];
    this.at = 0;
  }

  next(n) {
    for (; this.at < this.runs.length; this.at += 2) {
      if (n <= this.runs[this.at]) {
        this.runs[this.at] -= n;
        return this.runs[this.at + 1];
      }
      n -= this.runs[this.at];
    }
    return -1;
  }
}

module.exports = { RLEIterator };
