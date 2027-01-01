function checkZeroOnes(s) {
  const longest = (sep) => Math.max(...s.split(sep).map((p) => p.length));
  return longest('0') > longest('1');
}

module.exports = { checkZeroOnes };
