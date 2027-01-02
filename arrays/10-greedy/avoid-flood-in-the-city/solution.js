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
function avoidFlood(rains) {
  const result = new Array(rains.length).fill(1);
  const full = new Map();
  const dry = [];
  for (let day = 0; day < rains.length; day++) {
    const lake = rains[day];
    if (!lake) {
      dry.push(day);
      continue;
    }
    result[day] = -1;
    if (full.has(lake)) {
      const i = upperBound(dry, full.get(lake));
      if (i === dry.length) return [];
      result[dry[i]] = lake;
      dry.splice(i, 1);
    }
    full.set(lake, day);
  }
  return result;
}

module.exports = { avoidFlood };
