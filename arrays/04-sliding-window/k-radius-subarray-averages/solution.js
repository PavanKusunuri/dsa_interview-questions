function getAverages(nums, k) {
  const n = nums.length;
  const width = 2 * k + 1;
  const result = new Array(n).fill(-1);
  if (width > n) return result;
  let window = 0;
  for (let i = 0; i < width; i++) window += nums[i];
  for (let i = k; i < n - k; i++) {
    result[i] = Math.floor(window / width);
    if (i + k + 1 < n) window += nums[i + k + 1] - nums[i - k];
  }
  return result;
}

module.exports = { getAverages };
