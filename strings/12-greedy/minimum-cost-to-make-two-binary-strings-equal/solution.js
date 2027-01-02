function minimumCost(s, t, flipCost, swapCost, crossCost) {
  let zeroOne = 0;
  let oneZero = 0;
  for (let i = 0; i < s.length; i++) {
    if (s[i] < t[i]) zeroOne++;
    else if (s[i] > t[i]) oneZero++;
  }
  const pairs = BigInt(Math.min(zeroOne, oneZero));
  const rest = BigInt(Math.abs(zeroOne - oneZero));
  const flip = BigInt(flipCost);
  const swap = BigInt(swapCost);
  const cross = BigInt(crossCost);
  const min = (a, b) => (a < b ? a : b);
  return Number(pairs * min(swap, 2n * flip) + (rest / 2n) * min(cross + swap, 2n * flip) + (rest % 2n) * flip);
}

module.exports = { minimumCost };
