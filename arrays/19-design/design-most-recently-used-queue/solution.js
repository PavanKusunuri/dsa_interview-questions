class MRUQueue {
  constructor(n) {
    this.size = Math.floor(Math.sqrt(n)) + 1;
    this.blocks = [];
    for (let i = 1; i <= n; i += this.size) {
      this.blocks.push(Array.from({ length: Math.min(this.size, n - i + 1) }, (_, j) => i + j));
    }
  }

  fetch(k) {
    let index = k - 1;
    let i = 0;
    while (index >= this.blocks[i].length) index -= this.blocks[i++].length;
    const [value] = this.blocks[i].splice(index, 1);
    if (!this.blocks[i].length) this.blocks.splice(i, 1);
    if (!this.blocks.length || this.blocks[this.blocks.length - 1].length >= this.size) this.blocks.push([]);
    this.blocks[this.blocks.length - 1].push(value);
    return value;
  }
}

module.exports = { MRUQueue };
