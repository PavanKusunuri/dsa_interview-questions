function sumOfDigits(nums) {
  const total = [...String(Math.min(...nums))].reduce((sum, d) => sum + Number(d), 0);
  return 1 - (total % 2);
}

module.exports = { sumOfDigits };
