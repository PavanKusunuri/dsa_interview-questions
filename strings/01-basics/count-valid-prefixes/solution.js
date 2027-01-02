function countValidPrefixes(s) {
  let balance = 0;
  let total = 0;
  for (const c of s) {
    balance += c === '1' ? 1 : -1;
    if (Math.abs(balance) <= 1) total++;
  }
  return total;
}

module.exports = { countValidPrefixes };
