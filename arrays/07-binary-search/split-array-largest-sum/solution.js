function splitArray(nums, k) {
  const parts = (limit) => {
    let count = 1;
    let total = 0;
    for (const x of nums) {
      if (total + x > limit) {
        count++;
        total = 0;
      }
      total += x;
    }
    return count;
  };
  let low = Math.max(...nums);
  let high = nums.reduce((a, b) => a + b, 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (parts(mid) <= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { splitArray };
