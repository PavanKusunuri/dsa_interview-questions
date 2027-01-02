function minimumSize(nums, maxOperations) {
  let low = 1;
  let high = nums.reduce((a, b) => Math.max(a, b), 0);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (nums.reduce((total, x) => total + Math.floor((x - 1) / mid), 0) <= maxOperations) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { minimumSize };
