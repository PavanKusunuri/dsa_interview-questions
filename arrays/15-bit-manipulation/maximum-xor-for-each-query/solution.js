function getMaximumXor(nums, maximumBit) {
  const mask = (1 << maximumBit) - 1;
  let prefix = 0;
  return nums.map((x) => (prefix ^= x) ^ mask).reverse();
}

module.exports = { getMaximumXor };
