function breakPalindrome(palindrome) {
  const n = palindrome.length;
  if (n === 1) return '';
  for (let i = 0; i < Math.floor(n / 2); i++) {
    if (palindrome[i] !== 'a') return palindrome.slice(0, i) + 'a' + palindrome.slice(i + 1);
  }
  return palindrome.slice(0, -1) + 'b';
}

module.exports = { breakPalindrome };
