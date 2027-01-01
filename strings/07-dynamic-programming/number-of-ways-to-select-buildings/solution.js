function numberOfWaysSelect(s) {
  let zero = 0;
  let one = 0;
  let zeroOne = 0;
  let oneZero = 0;
  let total = 0;
  for (const c of s) {
    if (c === '0') {
      total += zeroOne;
      oneZero += one;
      zero++;
    } else {
      total += oneZero;
      zeroOne += zero;
      one++;
    }
  }
  return total;
}

module.exports = { numberOfWaysSelect };
