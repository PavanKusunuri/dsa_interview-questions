function findInMountainArray(mountainArr, target) {
  // LeetCode passes (target, mountainArr) with get() and length(); the tests pass an array
  const plain = Array.isArray(mountainArr);
  const get = (i) => (plain ? mountainArr[i] : mountainArr.get(i));
  const n = plain ? mountainArr.length : mountainArr.length();
  let low = 0;
  let high = n - 1;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (get(mid) < get(mid + 1)) low = mid + 1;
    else high = mid;
  }
  const peak = low;
  const search = (from, to, rising) => {
    while (from <= to) {
      const mid = (from + to) >> 1;
      const value = get(mid);
      if (value === target) return mid;
      if (value < target === rising) from = mid + 1;
      else to = mid - 1;
    }
    return -1;
  };
  const found = search(0, peak, true);
  return found >= 0 ? found : search(peak + 1, n - 1, false);
}

module.exports = { findInMountainArray };
