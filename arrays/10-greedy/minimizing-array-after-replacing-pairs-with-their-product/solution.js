function minArrayLength(nums, k) {
  if (nums.includes(0)) return 1;
  let parts = 1;
  let current = nums[0];
  for (const x of nums.slice(1)) {
    if (current * x <= k) current *= x;
    else {
      parts++;
      current = x;
    }
  }
  return parts;
}

module.exports = { minArrayLength };
