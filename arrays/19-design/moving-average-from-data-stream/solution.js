class MovingAverage {
  constructor(size) {
    this.size = size;
    this.window = [];
    this.total = 0;
  }

  next(val) {
    this.window.push(val);
    this.total += val;
    if (this.window.length > this.size) this.total -= this.window.shift();
    return this.total / this.window.length;
  }
}

module.exports = { MovingAverage };
