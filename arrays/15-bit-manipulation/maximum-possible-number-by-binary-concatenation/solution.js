function maxGoodNumber(nums) {
  const [a, b, c] = nums.map((x) => x.toString(2));
  const orders = [a + b + c, a + c + b, b + a + c, b + c + a, c + a + b, c + b + a];
  return Math.max(...orders.map((word) => parseInt(word, 2)));
}

module.exports = { maxGoodNumber };
