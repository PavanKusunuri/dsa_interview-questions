function maxPalindromes(s, k) {
  const isPalindrome = (i, j) => {
    while (i < j && s[i] === s[j]) {
      i++;
      j--;
    }
    return i >= j;
  };
  let count = 0;
  let start = 0;
  for (let end = k; end <= s.length; end++) {
    for (const length of [k, k + 1]) {
      if (end - length >= start && isPalindrome(end - length, end - 1)) {
        count++;
        start = end;
        break;
      }
    }
  }
  return count;
}

module.exports = { maxPalindromes };
