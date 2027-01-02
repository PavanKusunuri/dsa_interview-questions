function countDigitOccurrences(nums, digit) {
  return nums.reduce((total, x) => total + String(x).split(String(digit)).length - 1, 0);
}

module.exports = { countDigitOccurrences };
