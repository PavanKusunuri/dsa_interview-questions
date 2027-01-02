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
function minOperations(nums) {
  const tails = [];
  for (const x of nums) tails[upperBound(tails, -x)] = -x;
  return tails.length;
}

module.exports = { minOperations };
