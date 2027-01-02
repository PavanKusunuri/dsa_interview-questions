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
function maximumSumQueries(nums1, nums2, queries) {
  const points = nums1.map((a, i) => [a, nums2[i]]).sort((p, q) => q[0] - p[0]);
  const result = new Array(queries.length).fill(-1);
  const seconds = [];
  const sums = [];
  let j = 0;
  for (const i of queries.map((_, i) => i).sort((a, b) => queries[b][0] - queries[a][0])) {
    const [x, y] = queries[i];
    for (; j < points.length && points[j][0] >= x; j++) {
      const [a, b] = points[j];
      if (seconds.length && b <= seconds[seconds.length - 1]) continue;
      while (sums.length && sums[sums.length - 1] <= a + b) {
        sums.pop();
        seconds.pop();
      }
      seconds.push(b);
      sums.push(a + b);
    }
    const at = lowerBound(seconds, y);
    if (at < seconds.length) result[i] = sums[at];
  }
  return result;
}

module.exports = { maximumSumQueries };
