function sortPermutation(nums) {
  const wrong = nums.filter((x, i) => x !== i);
  return wrong.length ? wrong.reduce((a, b) => a & b) : 0;
}

module.exports = { sortPermutation };
