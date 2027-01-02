class Vector2D {
  constructor(vec) {
    this.vec = vec;
    this.row = 0;
    this.col = 0;
  }

  settle() {
    while (this.row < this.vec.length && this.col === this.vec[this.row].length) {
      this.row++;
      this.col = 0;
    }
  }

  next() {
    this.settle();
    return this.vec[this.row][this.col++];
  }

  hasNext() {
    this.settle();
    return this.row < this.vec.length;
  }
}

module.exports = { Vector2D };
