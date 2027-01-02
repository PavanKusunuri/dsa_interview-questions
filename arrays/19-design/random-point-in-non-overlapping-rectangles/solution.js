// first index whose value is > x
const upperBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] <= x) low = mid + 1;
    else high = mid;
  }
  return low;
};
class Solution {
  constructor(rects) {
    this.rects = rects;
    let sum = 0;
    this.total = rects.map(([a, b, x, y]) => (sum += (x - a + 1) * (y - b + 1)));
  }

  pick() {
    const target = Math.floor(Math.random() * this.total[this.total.length - 1]);
    const [a, b, x, y] = this.rects[upperBound(this.total, target)];
    const between = (low, high) => low + Math.floor(Math.random() * (high - low + 1));
    return [between(a, x), between(b, y)];
  }
}

module.exports = { Solution };
