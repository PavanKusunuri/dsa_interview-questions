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
function successfulPairs(spells, potions, success) {
  const s = [...potions].sort((a, b) => a - b);
  return spells.map((spell) => s.length - lowerBound(s, Math.ceil(success / spell)));
}

module.exports = { successfulPairs };
