class StringIterator {
  constructor(compressedString) {
    this.blocks = [...compressedString.matchAll(/(\D)(\d+)/g)].map((m) => [m[1], Number(m[2])]).reverse();
    this.letter = ' ';
    this.left = 0;
  }

  next() {
    if (!this.hasNext()) return ' ';
    if (!this.left) [this.letter, this.left] = this.blocks.pop();
    this.left--;
    return this.letter;
  }

  hasNext() {
    return this.left > 0 || this.blocks.length > 0;
  }
}

module.exports = { StringIterator };
