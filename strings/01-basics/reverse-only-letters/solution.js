function reverseOnlyLetters(s) {
  const isLetter = (c) => /[a-z]/i.test(c);
  const chars = s.split('');
  let i = 0;
  let j = chars.length - 1;
  while (i < j) {
    if (!isLetter(chars[i])) i++;
    else if (!isLetter(chars[j])) j--;
    else {
      [chars[i], chars[j]] = [chars[j], chars[i]];
      i++;
      j--;
    }
  }
  return chars.join('');
}

module.exports = { reverseOnlyLetters };
