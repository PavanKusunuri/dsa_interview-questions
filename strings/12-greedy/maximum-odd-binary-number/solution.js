function maximumOddBinaryNumber(s) {
  const ones = s.split('1').length - 1;
  return '1'.repeat(ones - 1) + '0'.repeat(s.length - ones) + '1';
}

module.exports = { maximumOddBinaryNumber };
