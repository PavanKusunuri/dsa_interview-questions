function minimumRightShifts(nums) {
  const n = nums.length;
  const drops = [...nums.keys()].filter((i) => nums[i] > nums[(i + 1) % n]);
  if (drops.length > 1) return -1;
  return drops.length ? n - 1 - drops[0] : 0;
}

module.exports = { minimumRightShifts };
