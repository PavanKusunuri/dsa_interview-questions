function distinctDifferenceArray(nums) {
  const suffix = new Array(nums.length + 1).fill(0);
  let seen = new Set();
  for (let i = nums.length - 1; i >= 0; i--) {
    seen.add(nums[i]);
    suffix[i] = seen.size;
  }
  seen = new Set();
  return nums.map((x, i) => {
    seen.add(x);
    return seen.size - suffix[i + 1];
  });
}

module.exports = { distinctDifferenceArray };
