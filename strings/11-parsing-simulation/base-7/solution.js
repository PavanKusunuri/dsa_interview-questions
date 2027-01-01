function convertToBase7(num) {
  const sign = num < 0 ? '-' : '';
  let value = Math.abs(num);
  let digits = '';
  do {
    digits = (value % 7) + digits;
    value = Math.floor(value / 7);
  } while (value);
  return sign + digits;
}

module.exports = { convertToBase7 };
