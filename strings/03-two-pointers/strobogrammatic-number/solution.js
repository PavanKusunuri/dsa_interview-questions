function isStrobogrammatic(num) {
  const rotate = { 0: '0', 1: '1', 8: '8', 6: '9', 9: '6' };
  for (let i = 0, j = num.length - 1; i <= j; i++, j--) {
    if (rotate[num[i]] !== num[j]) return false;
  }
  return true;
}

module.exports = { isStrobogrammatic };
