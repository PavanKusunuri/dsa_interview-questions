function rotateElements(nums, k) {
  const values = nums.filter((x) => x >= 0);
  let at = 0;
  return nums.map((x) => (x >= 0 ? values[(at++ + k) % values.length] : x));
}

module.exports = { rotateElements };
