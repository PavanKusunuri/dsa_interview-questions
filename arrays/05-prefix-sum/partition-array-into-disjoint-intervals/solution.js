function partitionDisjoint(nums) {
  let length = 1;
  let leftMax = nums[0];
  let seenMax = nums[0];
  nums.forEach((x, i) => {
    seenMax = Math.max(seenMax, x);
    if (x < leftMax) {
      length = i + 1;
      leftMax = seenMax;
    }
  });
  return length;
}

module.exports = { partitionDisjoint };
