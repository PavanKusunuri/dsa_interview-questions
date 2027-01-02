function addNegabinary(arr1, arr2) {
  const result = [];
  let carry = 0;
  for (let i = arr1.length - 1, j = arr2.length - 1; i >= 0 || j >= 0 || carry; i--, j--) {
    carry += (arr1[i] ?? 0) + (arr2[j] ?? 0);
    result.push(carry & 1);
    carry = -(carry >> 1) || 0;
  }
  while (result.length > 1 && !result[result.length - 1]) result.pop();
  return result.reverse();
}

module.exports = { addNegabinary };
