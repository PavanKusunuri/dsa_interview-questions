function getXORSum(arr1, arr2) {
  const xor = (list) => list.reduce((a, b) => a ^ b, 0);
  return xor(arr1) & xor(arr2);
}

module.exports = { getXORSum };
