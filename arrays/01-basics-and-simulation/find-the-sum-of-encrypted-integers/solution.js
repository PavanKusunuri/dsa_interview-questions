function sumOfEncryptedInt(nums) {
  return nums.reduce((total, x) => {
    const digits = String(x);
    return total + Number(String(Math.max(...digits)).repeat(digits.length));
  }, 0);
}

module.exports = { sumOfEncryptedInt };
