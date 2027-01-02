class OrderedStream {
  constructor(n) {
    this.values = new Array(n + 2).fill(null);
    this.next = 1;
  }

  insert(idKey, value) {
    this.values[idKey] = value;
    const start = this.next;
    while (this.values[this.next] !== null) this.next++;
    return this.values.slice(start, this.next);
  }
}

module.exports = { OrderedStream };
