function missingNumber(arr) {
  return ((arr[0] + arr[arr.length - 1]) * (arr.length + 1)) / 2 - arr.reduce((a, b) => a + b, 0);
}

module.exports = { missingNumber };
