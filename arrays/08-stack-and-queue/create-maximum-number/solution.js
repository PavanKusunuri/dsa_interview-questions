function maxNumber(nums1, nums2, k) {
  const pick = (nums, size) => {
    const stack = [];
    let drop = nums.length - size;
    for (const d of nums) {
      while (drop && stack.length && stack[stack.length - 1] < d) {
        stack.pop();
        drop--;
      }
      stack.push(d);
    }
    return stack.slice(0, size);
  };
  // is a (from i) larger than b (from j), comparing digit by digit?
  const greater = (a, i, b, j) => {
    while (i < a.length && j < b.length && a[i] === b[j]) {
      i++;
      j++;
    }
    return j === b.length || (i < a.length && a[i] > b[j]);
  };
  const merge = (a, b) => {
    const out = [];
    for (let i = 0, j = 0; i < a.length || j < b.length; ) out.push(greater(a, i, b, j) ? a[i++] : b[j++]);
    return out;
  };
  let best = null;
  for (let i = Math.max(0, k - nums2.length); i <= Math.min(k, nums1.length); i++) {
    const candidate = merge(pick(nums1, i), pick(nums2, k - i));
    if (!best || greater(candidate, 0, best, 0)) best = candidate;
  }
  return best;
}

module.exports = { maxNumber };
