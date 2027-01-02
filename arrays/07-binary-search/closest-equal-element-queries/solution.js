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
function solveQueries(nums, queries) {
  const n = nums.length;
  const positions = new Map();
  nums.forEach((x, i) => {
    if (!positions.has(x)) positions.set(x, []);
    positions.get(x).push(i);
  });
  return queries.map((q) => {
    const places = positions.get(nums[q]);
    if (places.length === 1) return -1;
    const at = lowerBound(places, q);
    const left = (q - places[(at - 1 + places.length) % places.length] + n) % n;
    const right = (places[(at + 1) % places.length] - q + n) % n;
    return Math.min(left, right);
  });
}

module.exports = { solveQueries };
