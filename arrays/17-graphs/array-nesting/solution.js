function arrayNesting(nums) {
  const seen = new Array(nums.length).fill(false);
  let best = 0;
  for (let i = 0; i < nums.length; i++) {
    let length = 0;
    for (let j = i; !seen[j]; j = nums[j]) {
      seen[j] = true;
      length++;
    }
    best = Math.max(best, length);
  }
  return best;
}

module.exports = { arrayNesting };
