function tupleSameProduct(nums) {
  const count = new Map();
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      const product = nums[i] * nums[j];
      const seen = count.get(product) ?? 0;
      total += 8 * seen;
      count.set(product, seen + 1);
    }
  }
  return total;
}

module.exports = { tupleSameProduct };
