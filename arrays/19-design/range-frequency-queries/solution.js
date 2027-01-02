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
class RangeFreqQuery {
  constructor(arr) {
    this.at = new Map();
    arr.forEach((x, i) => {
      if (!this.at.has(x)) this.at.set(x, []);
      this.at.get(x).push(i);
    });
  }

  query(left, right, value) {
    const places = this.at.get(value) ?? [];
    return upperBound(places, right) - lowerBound(places, left);
  }
}

module.exports = { RangeFreqQuery };
