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
function kthSmallestProduct(nums1, nums2, k) {
  const m = nums2.length;
  const count = (limit) => {
    let total = 0;
    for (const x of nums1) {
      if (x > 0) total += upperBound(nums2, Math.floor(limit / x));
      else if (x < 0) total += m - lowerBound(nums2, Math.ceil(limit / x));
      else if (limit >= 0) total += m;
    }
    return total;
  };
  let low = -1e10;
  let high = 1e10;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (count(mid) >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { kthSmallestProduct };
