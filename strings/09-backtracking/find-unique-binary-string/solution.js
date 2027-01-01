function findDifferentBinaryString(nums) {
  return nums.map((s, i) => (s[i] === '0' ? '1' : '0')).join('');
}

module.exports = { findDifferentBinaryString };
