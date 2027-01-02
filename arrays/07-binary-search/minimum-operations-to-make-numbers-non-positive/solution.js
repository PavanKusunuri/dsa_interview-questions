function minOperations(nums, x, y) {
  let low = 0;
  let high = Math.ceil(nums.reduce((a, b) => Math.max(a, b)) / y);
  while (low < high) {
    const t = Math.floor((low + high) / 2);
    const boosts = nums.reduce((total, v) => total + Math.max(0, Math.ceil((v - t * y) / (x - y))), 0);
    if (boosts <= t) high = t;
    else low = t + 1;
  }
  return low;
}

module.exports = { minOperations };
