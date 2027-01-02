function findMaxAverage(nums, k) {
  const reachable = (target) => {
    let total = 0;
    for (let i = 0; i < k; i++) total += nums[i] - target;
    let behind = 0;
    let lowest = 0;
    if (total >= 0) return true;
    for (let i = k; i < nums.length; i++) {
      total += nums[i] - target;
      behind += nums[i - k] - target;
      lowest = Math.min(lowest, behind);
      if (total >= lowest) return true;
    }
    return false;
  };
  let low = nums.reduce((a, b) => Math.min(a, b));
  let high = nums.reduce((a, b) => Math.max(a, b));
  while (high - low > 1e-6) {
    const mid = (low + high) / 2;
    if (reachable(mid)) low = mid;
    else high = mid;
  }
  return low;
}

module.exports = { findMaxAverage };
