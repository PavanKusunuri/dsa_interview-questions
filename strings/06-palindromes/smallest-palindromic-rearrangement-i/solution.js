function smallestPalindromeRearrangement(s) {
  const n = s.length;
  const half = [...s.slice(0, n >> 1)].sort();
  const middle = n % 2 ? s[n >> 1] : '';
  return half.join('') + middle + half.reverse().join('');
}

module.exports = { smallestPalindromeRearrangement };
