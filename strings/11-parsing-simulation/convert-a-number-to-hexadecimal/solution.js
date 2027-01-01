function toHex(num) {
  let value = num >>> 0;
  let result = '';
  do {
    result = '0123456789abcdef'[value & 15] + result;
    value >>>= 4;
  } while (value);
  return result;
}

module.exports = { toHex };
