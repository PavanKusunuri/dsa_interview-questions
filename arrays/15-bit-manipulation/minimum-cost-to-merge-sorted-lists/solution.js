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
function minMergeCost(lists) {
  const n = lists.length;
  const values = [...new Set(lists.flat())].sort((a, b) => a - b);
  const size = new Array(1 << n).fill(0);
  const median = new Array(1 << n).fill(0);
  const best = new Array(1 << n).fill(0);
  for (let mask = 1; mask < 1 << n; mask++) {
    const members = lists.filter((_, i) => (mask >> i) & 1);
    size[mask] = members.reduce((total, a) => total + a.length, 0);
    const need = Math.ceil(size[mask] / 2);
    let low = 0;
    let high = values.length - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (members.reduce((total, a) => total + upperBound(a, values[mid]), 0) >= need) high = mid;
      else low = mid + 1;
    }
    median[mask] = values[low];
    if (!(mask & (mask - 1))) continue;
    let cheapest = Infinity;
    const first = mask & -mask;
    const rest = mask ^ first;
    for (let part = rest; part; ) {
      part = (part - 1) & rest;
      const a = first | part;
      const b = mask ^ a;
      cheapest = Math.min(cheapest, best[a] + best[b] + Math.abs(median[a] - median[b]));
    }
    best[mask] = cheapest + size[mask];
  }
  return best[(1 << n) - 1];
}

module.exports = { minMergeCost };
