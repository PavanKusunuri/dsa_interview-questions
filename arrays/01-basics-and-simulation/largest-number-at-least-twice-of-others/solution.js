function dominantIndex(nums) {
  const [first, second] = [...nums].sort((a, b) => b - a);
  return first >= 2 * second ? nums.indexOf(first) : -1;
}

module.exports = { dominantIndex };
