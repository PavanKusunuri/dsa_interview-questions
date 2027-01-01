function minimumLength(s) {
  let left = 0;
  let right = s.length - 1;
  while (left < right && s[left] === s[right]) {
    const char = s[left];
    while (left <= right && s[left] === char) left++;
    while (right >= left && s[right] === char) right--;
  }
  return right - left + 1;
}

module.exports = { minimumLength };
