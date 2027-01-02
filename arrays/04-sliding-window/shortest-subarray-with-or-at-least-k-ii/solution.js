function minimumSubarrayLength(nums, k) {
  const bits = new Array(30).fill(0);
  let value = 0;
  let left = 0;
  let best = Infinity;
  nums.forEach((x, right) => {
    value |= x;
    for (let b = 0; b < 30; b++) bits[b] += (x >> b) & 1;
    while (left <= right && value >= k) {
      best = Math.min(best, right - left + 1);
      for (let b = 0; b < 30; b++) {
        if ((nums[left] >> b) & 1 && !--bits[b]) value &= ~(1 << b);
      }
      left++;
    }
  });
  return best === Infinity ? -1 : best;
}

module.exports = { minimumSubarrayLength };
