function kLengthApart(nums, k) {
  let last = -Infinity;
  for (let i = 0; i < nums.length; i++) {
    if (!nums[i]) continue;
    if (i - last - 1 < k) return false;
    last = i;
  }
  return true;
}

module.exports = { kLengthApart };
