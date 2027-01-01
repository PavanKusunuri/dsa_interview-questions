function canPermutePalindrome(s) {
  const odd = new Set();
  for (const c of s) {
    if (!odd.delete(c)) odd.add(c);
  }
  return odd.size <= 1;
}

module.exports = { canPermutePalindrome };
