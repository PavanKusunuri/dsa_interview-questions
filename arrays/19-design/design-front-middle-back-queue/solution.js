class FrontMiddleBackQueue {
  constructor() {
    this.front = [];
    this.back = [];
  }

  balance() {
    while (this.front.length > this.back.length) this.back.unshift(this.front.pop());
    while (this.back.length > this.front.length + 1) this.front.push(this.back.shift());
  }

  pushFront(val) {
    this.front.unshift(val);
    this.balance();
  }

  pushMiddle(val) {
    this.front.push(val);
    this.balance();
  }

  pushBack(val) {
    this.back.push(val);
    this.balance();
  }

  popFront() {
    if (!this.back.length) return -1;
    const value = this.front.length ? this.front.shift() : this.back.shift();
    this.balance();
    return value;
  }

  popMiddle() {
    if (!this.back.length) return -1;
    const value = this.front.length === this.back.length ? this.front.pop() : this.back.shift();
    this.balance();
    return value;
  }

  popBack() {
    if (!this.back.length) return -1;
    const value = this.back.pop();
    this.balance();
    return value;
  }
}

module.exports = { FrontMiddleBackQueue };
