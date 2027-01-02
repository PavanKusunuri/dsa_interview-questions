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
  constructor(w) {
    let sum = 0;
    this.total = w.map((x) => (sum += x));
  }

  pickIndex() {
    return upperBound(this.total, Math.floor(Math.random() * this.total[this.total.length - 1]));
  }
}

module.exports = { Solution };
