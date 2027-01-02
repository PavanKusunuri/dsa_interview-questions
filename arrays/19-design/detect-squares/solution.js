class DetectSquares {
  constructor() {
    this.countOf = new Map();
  }

  add(point) {
    const key = point[0] * 1001 + point[1];
    this.countOf.set(key, (this.countOf.get(key) ?? 0) + 1);
  }

  count(point) {
    const [x, y] = point;
    let total = 0;
    for (const [key, c] of this.countOf) {
      const a = Math.floor(key / 1001);
      const b = key % 1001;
      if (a === x || Math.abs(a - x) !== Math.abs(b - y)) continue;
      total += c * (this.countOf.get(a * 1001 + y) ?? 0) * (this.countOf.get(x * 1001 + b) ?? 0);
    }
    return total;
  }
}

module.exports = { DetectSquares };
