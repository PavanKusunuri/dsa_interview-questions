function largestGoodInteger(num) {
  for (let d = 9; d >= 0; d--) {
    const triple = String(d).repeat(3);
    if (num.includes(triple)) return triple;
  }
  return '';
}

module.exports = { largestGoodInteger };
