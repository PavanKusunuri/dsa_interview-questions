function removeTrailingZeros(num) {
  let end = num.length;
  while (end && num[end - 1] === '0') end--;
  return num.slice(0, end);
}

module.exports = { removeTrailingZeros };
