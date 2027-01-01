function reverseVowels(s) {
  const vowels = new Set('aeiouAEIOU');
  const chars = s.split('');
  let left = 0;
  let right = chars.length - 1;
  while (left < right) {
    if (!vowels.has(chars[left])) left++;
    else if (!vowels.has(chars[right])) right--;
    else {
      [chars[left], chars[right]] = [chars[right], chars[left]];
      left++;
      right--;
    }
  }
  return chars.join('');
}

module.exports = { reverseVowels };
