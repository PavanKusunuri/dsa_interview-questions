function constructTransformedArray(nums) {
  const n = nums.length;
  return nums.map((x, i) => nums[(((i + x) % n) + n) % n]);
}

module.exports = { constructTransformedArray };
