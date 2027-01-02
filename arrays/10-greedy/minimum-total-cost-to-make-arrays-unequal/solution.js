function minimumTotalCost(nums1, nums2) {
  let total = 0;
  let same = 0;
  let value = 0;
  let top = 0;
  const count = new Map();
  nums1.forEach((a, i) => {
    if (a !== nums2[i]) return;
    total += i;
    same++;
    count.set(a, (count.get(a) ?? 0) + 1);
    if (count.get(a) > top) {
      top = count.get(a);
      value = a;
    }
  });
  let extra = 2 * top - same;
  for (let i = 0; i < nums1.length && extra > 0; i++) {
    if (nums1[i] !== nums2[i] && nums1[i] !== value && nums2[i] !== value) {
      total += i;
      extra--;
    }
  }
  return extra > 0 ? -1 : total;
}

module.exports = { minimumTotalCost };
