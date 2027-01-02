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
function findMaximumLength(nums) {
  const n = nums.length;
  const prefix = [0];
  for (const x of nums) prefix.push(prefix[prefix.length - 1] + x);
  const earliest = new Array(n + 2).fill(0);
  const length = new Array(n + 1).fill(0);
  let cut = 0;
  for (let i = 1; i <= n; i++) {
    cut = Math.max(cut, earliest[i]);
    length[i] = length[cut] + 1;
    const after = lowerBound(prefix, 2 * prefix[i] - prefix[cut]);
    earliest[after] = Math.max(earliest[after], i);
  }
  return length[n];
}

module.exports = { findMaximumLength };
