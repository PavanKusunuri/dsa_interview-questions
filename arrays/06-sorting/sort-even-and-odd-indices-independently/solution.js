function sortEvenOdd(nums) {
  const even = nums.filter((_, i) => i % 2 === 0).sort((a, b) => a - b);
  const odd = nums.filter((_, i) => i % 2 === 1).sort((a, b) => b - a);
  return nums.map((_, i) => (i % 2 ? odd[i >> 1] : even[i >> 1]));
}

module.exports = { sortEvenOdd };
