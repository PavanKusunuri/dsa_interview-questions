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
function fullBloomFlowers(flowers, people) {
  const starts = flowers.map(([s]) => s).sort((a, b) => a - b);
  const ends = flowers.map(([, e]) => e).sort((a, b) => a - b);
  return people.map((t) => upperBound(starts, t) - lowerBound(ends, t));
}

module.exports = { fullBloomFlowers };
