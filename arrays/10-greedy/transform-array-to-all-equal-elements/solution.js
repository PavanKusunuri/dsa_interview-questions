function canMakeEqual(nums, k) {
  return [1, -1].some((target) => {
    let flips = 0;
    let current = nums[0];
    for (let i = 1; i < nums.length; i++) {
      let following = nums[i];
      if (current !== target) {
        flips++;
        following = -following;
      }
      current = following;
    }
    return current === target && flips <= k;
  });
}

module.exports = { canMakeEqual };
