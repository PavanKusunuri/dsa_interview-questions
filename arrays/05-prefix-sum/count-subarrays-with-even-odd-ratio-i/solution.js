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
function countRatioSubarrays(nums, a, b) {
  const seen = [0];
  let balance = 0;
  let total = 0;
  for (const x of nums) {
    balance += x % 2 ? -a : b;
    total += seen.length - lowerBound(seen, balance);
    seen.splice(lowerBound(seen, balance), 0, balance);
  }
  return total;
}

module.exports = { countRatioSubarrays };
