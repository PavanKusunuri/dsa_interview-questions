function minPatches(nums, n) {
  let reach = 1;
  let i = 0;
  let patches = 0;
  while (reach <= n) {
    if (i < nums.length && nums[i] <= reach) reach += nums[i++];
    else {
      reach *= 2;
      patches++;
    }
  }
  return patches;
}

module.exports = { minPatches };
