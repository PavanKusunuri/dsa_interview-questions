function largestNumber(nums) {
  const result = nums
    .map(String)
    .sort((a, b) => (a + b > b + a ? -1 : a + b < b + a ? 1 : 0))
    .join('');
  return result[0] === '0' ? '0' : result;
}

module.exports = { largestNumber };
