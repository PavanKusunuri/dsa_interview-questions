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
function minAbsoluteSumDiff(nums1, nums2) {
  const s = [...nums1].sort((a, b) => a - b);
  let total = 0;
  let saving = 0;
  nums2.forEach((b, k) => {
    const d = Math.abs(nums1[k] - b);
    total += d;
    const i = lowerBound(s, b);
    for (const j of [i - 1, i]) if (j >= 0 && j < s.length) saving = Math.max(saving, d - Math.abs(s[j] - b));
  });
  return (total - saving) % 1000000007;
}

module.exports = { minAbsoluteSumDiff };
