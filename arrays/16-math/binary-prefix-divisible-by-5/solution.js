function prefixesDivBy5(nums) {
  let value = 0;
  return nums.map((bit) => (value = (2 * value + bit) % 5) === 0);
}

module.exports = { prefixesDivBy5 };
