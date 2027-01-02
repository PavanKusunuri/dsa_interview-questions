function separateDigits(nums) {
  return [...nums.join('')].map(Number);
}

module.exports = { separateDigits };
