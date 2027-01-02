function checkArray(nums, k) {
  const ends = new Array(nums.length + 1).fill(0);
  let active = 0;
  for (let i = 0; i < nums.length; i++) {
    active -= ends[i];
    const need = nums[i] - active;
    if (need < 0 || (need && i + k > nums.length)) return false;
    if (need) {
      active += need;
      ends[i + k] += need;
    }
  }
  return true;
}

module.exports = { checkArray };
