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
function findTheDistanceValue(arr1, arr2, d) {
  const s = [...arr2].sort((a, b) => a - b);
  return arr1.filter((x) => {
    const i = lowerBound(s, x - d);
    return i === s.length || s[i] > x + d;
  }).length;
}

module.exports = { findTheDistanceValue };
