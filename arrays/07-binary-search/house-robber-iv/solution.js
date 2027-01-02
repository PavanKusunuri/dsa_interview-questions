function minCapability(nums, k) {
  let low = nums.reduce((a, b) => Math.min(a, b));
  let high = nums.reduce((a, b) => Math.max(a, b));
  while (low < high) {
    const mid = (low + high) >> 1;
    let taken = 0;
    let free = true;
    for (const x of nums) {
      if (free && x <= mid) {
        taken++;
        free = false;
      } else free = true;
    }
    if (taken >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minCapability };
