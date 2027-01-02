function findValidElements(nums) {
  const after = new Array(nums.length).fill(0);
  for (let i = nums.length - 2; i >= 0; i--) after[i] = Math.max(after[i + 1], nums[i + 1]);
  let before = 0;
  return nums.filter((x, i) => {
    const valid = x > before || x > after[i];
    before = Math.max(before, x);
    return valid;
  });
}

module.exports = { findValidElements };
