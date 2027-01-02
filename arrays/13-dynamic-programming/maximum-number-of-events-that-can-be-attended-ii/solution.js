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
function maxValue(events, k) {
  const s = [...events].sort((a, b) => a[0] - b[0]);
  const starts = s.map((e) => e[0]);
  const following = s.map((e) => upperBound(starts, e[1]));
  let best = new Array(s.length + 1).fill(0);
  for (let pick = 0; pick < k; pick++) {
    const current = new Array(s.length + 1).fill(0);
    for (let i = s.length - 1; i >= 0; i--) current[i] = Math.max(current[i + 1], s[i][2] + best[following[i]]);
    best = current;
  }
  return best[0];
}

module.exports = { maxValue };
