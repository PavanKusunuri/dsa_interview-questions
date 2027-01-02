function sumOddLengthSubarrays(arr) {
  const n = arr.length;
  return arr.reduce((total, x, i) => total + x * Math.ceil(((i + 1) * (n - i)) / 2), 0);
}

module.exports = { sumOddLengthSubarrays };
