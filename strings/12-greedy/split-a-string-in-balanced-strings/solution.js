function balancedStringSplit(s) {
  let balance = 0;
  let pieces = 0;
  for (const c of s) {
    balance += c === 'L' ? 1 : -1;
    if (balance === 0) pieces++;
  }
  return pieces;
}

module.exports = { balancedStringSplit };
