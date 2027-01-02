function minimumK(nums) {
  let low = 1;
  let high = 100000;
  while (low < high) {
    const k = (low + high) >> 1;
    if (nums.reduce((total, x) => total + Math.ceil(x / k), 0) <= k * k) high = k;
    else low = k + 1;
  }
  return low;
}

module.exports = { minimumK };
