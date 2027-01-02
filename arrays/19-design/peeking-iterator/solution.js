// Stands in for the iterator LeetCode passes in
class ArrayIterator {
  constructor(values) {
    this.values = values;
    this.at = 0;
  }

  next() {
    return this.values[this.at++];
  }

  hasNext() {
    return this.at < this.values.length;
  }
}

class PeekingIterator {
  constructor(iterator) {
    this.source = Array.isArray(iterator) ? new ArrayIterator(iterator) : iterator;
    this.fill();
  }

  fill() {
    this.more = this.source.hasNext();
    this.ahead = this.more ? this.source.next() : null;
  }

  peek() {
    return this.ahead;
  }

  next() {
    const value = this.ahead;
    this.fill();
    return value;
  }

  hasNext() {
    return this.more;
  }
}

module.exports = { PeekingIterator };
