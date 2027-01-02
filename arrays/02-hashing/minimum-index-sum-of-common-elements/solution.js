function minimumSum(nums1, nums2) {
  const first = new Map();
  nums1.forEach((x, i) => first.has(x) || first.set(x, i));
  let best = Infinity;
  nums2.forEach((x, j) => {
    if (first.has(x)) best = Math.min(best, first.get(x) + j);
  });
  return best < Infinity ? best : -1;
}

module.exports = { minimumSum };
