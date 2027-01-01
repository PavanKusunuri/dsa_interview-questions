function checkPalindromeFormation(a, b) {
  const isPalindrome = (s, i, j) => {
    while (i < j && s[i] === s[j]) {
      i++;
      j--;
    }
    return i >= j;
  };
  const check = (x, y) => {
    let i = 0;
    let j = x.length - 1;
    while (i < j && x[i] === y[j]) {
      i++;
      j--;
    }
    return isPalindrome(x, i, j) || isPalindrome(y, i, j);
  };
  return check(a, b) || check(b, a);
}

module.exports = { checkPalindromeFormation };
