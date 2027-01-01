function addStrings(num1, num2) {
  let i = num1.length - 1;
  let j = num2.length - 1;
  let carry = 0;
  let result = '';
  while (i >= 0 || j >= 0 || carry) {
    if (i >= 0) carry += Number(num1[i--]);
    if (j >= 0) carry += Number(num2[j--]);
    result = (carry % 10) + result;
    carry = Math.floor(carry / 10);
  }
  return result;
}

module.exports = { addStrings };
