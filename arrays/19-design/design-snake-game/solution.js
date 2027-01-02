class SnakeGame {
  constructor(width, height, food) {
    this.width = width;
    this.height = height;
    this.food = food.map(([r, c]) => r * width + c);
    this.eaten = 0;
    this.body = [[0, 0]];
    this.cells = new Set([0]);
  }

  move(direction) {
    const [dr, dc] = { U: [-1, 0], D: [1, 0], L: [0, -1], R: [0, 1] }[direction];
    const head = this.body[this.body.length - 1];
    const r = head[0] + dr;
    const c = head[1] + dc;
    if (r < 0 || r >= this.height || c < 0 || c >= this.width) return -1;
    const cell = r * this.width + c;
    if (this.food[this.eaten] === cell) this.eaten++;
    else {
      const [tr, tc] = this.body.shift();
      this.cells.delete(tr * this.width + tc);
    }
    if (this.cells.has(cell)) return -1;
    this.body.push([r, c]);
    this.cells.add(cell);
    return this.body.length - 1;
  }
}

module.exports = { SnakeGame };
