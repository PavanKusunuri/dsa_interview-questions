function findSpecialInteger(arr) {
  const step = Math.floor(arr.length / 4);
  return arr.find((x, i) => x === arr[i + step]);
}

module.exports = { findSpecialInteger };
