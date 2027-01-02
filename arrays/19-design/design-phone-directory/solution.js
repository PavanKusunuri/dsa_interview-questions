class PhoneDirectory {
  constructor(maxNumbers) {
    this.stack = Array.from({ length: maxNumbers }, (_, i) => maxNumbers - 1 - i);
    this.free = new Set(this.stack);
  }

  get() {
    if (!this.stack.length) return -1;
    const number = this.stack.pop();
    this.free.delete(number);
    return number;
  }

  check(number) {
    return this.free.has(number);
  }

  release(number) {
    if (this.free.has(number)) return;
    this.free.add(number);
    this.stack.push(number);
  }
}

module.exports = { PhoneDirectory };
