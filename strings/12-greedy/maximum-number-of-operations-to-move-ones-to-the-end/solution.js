function maxOperationsMoveOnes(s) {
  let ones = 0;
  let total = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === '1') ones++;
    else if (s[i - 1] === '1') total += ones;
  }
  return total;
}

module.exports = { maxOperationsMoveOnes };
