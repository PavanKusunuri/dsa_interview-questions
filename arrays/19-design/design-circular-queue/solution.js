class MyCircularQueue {
  constructor(k) {
    this.data = new Array(k).fill(0);
    this.head = 0;
    this.size = 0;
  }

  enQueue(value) {
    if (this.isFull()) return false;
    this.data[(this.head + this.size++) % this.data.length] = value;
    return true;
  }

  deQueue() {
    if (this.isEmpty()) return false;
    this.head = (this.head + 1) % this.data.length;
    this.size--;
    return true;
  }

  front() {
    return this.isEmpty() ? -1 : this.data[this.head];
  }

  rear() {
    return this.isEmpty() ? -1 : this.data[(this.head + this.size - 1) % this.data.length];
  }

  isEmpty() {
    return this.size === 0;
  }

  isFull() {
    return this.size === this.data.length;
  }
}

// LeetCode spells these with capitals
MyCircularQueue.prototype.Front = MyCircularQueue.prototype.front;
MyCircularQueue.prototype.Rear = MyCircularQueue.prototype.rear;

module.exports = { MyCircularQueue };
