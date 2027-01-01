function addBinary(a, b) {
  let i = a.length - 1;
  let j = b.length - 1;
  let carry = 0;
  let result = '';
  while (i >= 0 || j >= 0 || carry) {
    if (i >= 0) carry += Number(a[i--]);
    if (j >= 0) carry += Number(b[j--]);
    result = (carry % 2) + result;
    carry = carry >> 1;
  }
  return result;
}

module.exports = { addBinary };
