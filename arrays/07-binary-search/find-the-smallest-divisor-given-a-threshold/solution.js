function smallestDivisor(nums, threshold) {
  let low = 1;
  let high = Math.max(...nums);
  while (low < high) {
    const mid = (low + high) >> 1;
    if (nums.reduce((total, x) => total + Math.ceil(x / mid), 0) <= threshold) high = mid;
    else low = mid + 1;
  }
  return low;
}

module.exports = { smallestDivisor };
