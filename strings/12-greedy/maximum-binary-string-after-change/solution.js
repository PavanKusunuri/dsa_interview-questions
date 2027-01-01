function maximumBinaryString(binary) {
  const first = binary.indexOf('0');
  if (first < 0) return binary;
  const position = first + binary.split('0').length - 2;
  return '1'.repeat(position) + '0' + '1'.repeat(binary.length - position - 1);
}

module.exports = { maximumBinaryString };
