function countQuadruplets(nums) {
  const patterns = new Array(nums.length).fill(0);
  let total = 0;
  for (let l = 0; l < nums.length; l++) {
    let smaller = 0;
    for (let j = 0; j < l; j++) {
      if (nums[j] < nums[l]) {
        total += patterns[j];
        smaller++;
      } else patterns[j] += smaller;
    }
  }
  return total;
}

module.exports = { countQuadruplets };
