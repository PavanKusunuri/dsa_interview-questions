class MyCircularDeque {
  constructor(k) {
    this.data = new Array(k).fill(0);
    this.head = 0;
    this.size = 0;
  }

  insertFront(value) {
    if (this.isFull()) return false;
    this.head = (this.head - 1 + this.data.length) % this.data.length;
    this.data[this.head] = value;
    this.size++;
    return true;
  }

  insertLast(value) {
    if (this.isFull()) return false;
    this.data[(this.head + this.size++) % this.data.length] = value;
    return true;
  }

  deleteFront() {
    if (this.isEmpty()) return false;
    this.head = (this.head + 1) % this.data.length;
    this.size--;
    return true;
  }

  deleteLast() {
    if (this.isEmpty()) return false;
    this.size--;
    return true;
  }

  getFront() {
    return this.isEmpty() ? -1 : this.data[this.head];
  }

  getRear() {
    return this.isEmpty() ? -1 : this.data[(this.head + this.size - 1) % this.data.length];
  }

  isEmpty() {
    return this.size === 0;
  }

  isFull() {
    return this.size === this.data.length;
  }
}

module.exports = { MyCircularDeque };
