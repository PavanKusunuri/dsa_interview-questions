class ZigzagIterator {
  constructor(v1, v2) {
    this.queue = [v1, v2].filter((v) => v.length).map((v) => [v, 0]);
  }

  next() {
    const [values, i] = this.queue.shift();
    if (i + 1 < values.length) this.queue.push([values, i + 1]);
    return values[i];
  }

  hasNext() {
    return this.queue.length > 0;
  }
}

module.exports = { ZigzagIterator };
