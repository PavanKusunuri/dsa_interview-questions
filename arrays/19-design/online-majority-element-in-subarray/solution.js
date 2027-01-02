// first index whose value is >= x
const lowerBound = (a, x) => {
  let low = 0;
  let high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < x) low = mid + 1;
    else high = mid;
  }
  return low;
};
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
class MajorityChecker {
  constructor(arr) {
    this.arr = arr;
    this.at = new Map();
    arr.forEach((x, i) => {
      if (!this.at.has(x)) this.at.set(x, []);
      this.at.get(x).push(i);
    });
  }

  query(left, right, threshold) {
    for (let i = 0; i < 30; i++) {
      const x = this.arr[left + Math.floor(Math.random() * (right - left + 1))];
      const places = this.at.get(x);
      if (upperBound(places, right) - lowerBound(places, left) >= threshold) return x;
    }
    return -1;
  }
}

module.exports = { MajorityChecker };
