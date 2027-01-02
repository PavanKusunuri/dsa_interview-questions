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
function findRadius(houses, heaters) {
  const sorted = [...heaters].sort((a, b) => a - b);
  let radius = 0;
  for (const house of houses) {
    const i = lowerBound(sorted, house);
    const near = sorted.slice(Math.max(i - 1, 0), i + 1).map((h) => Math.abs(house - h));
    radius = Math.max(radius, Math.min(...near));
  }
  return radius;
}

module.exports = { findRadius };
