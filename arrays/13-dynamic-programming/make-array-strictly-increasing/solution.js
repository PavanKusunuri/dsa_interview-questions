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
function makeArrayIncreasing(arr1, arr2) {
  const options = [...new Set(arr2)].sort((a, b) => a - b);
  let states = new Map([[-1, 0]]);
  for (const x of arr1) {
    const following = new Map();
    const keep = (value, used) => following.set(value, Math.min(following.get(value) ?? Infinity, used));
    for (const [last, used] of states) {
      if (x > last) keep(x, used);
      const i = upperBound(options, last);
      if (i < options.length) keep(options[i], used + 1);
    }
    states = following;
  }
  return states.size ? Math.min(...states.values()) : -1;
}

module.exports = { makeArrayIncreasing };
