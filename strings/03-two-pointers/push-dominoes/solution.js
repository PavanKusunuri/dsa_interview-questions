function pushDominoes(dominoes) {
  const chars = ['L', ...dominoes, 'R'];
  let left = 0;
  for (let right = 1; right < chars.length; right++) {
    if (chars[right] === '.') continue;
    if (chars[left] === chars[right]) {
      chars.fill(chars[left], left + 1, right);
    } else if (chars[left] === 'R') {
      for (let i = left + 1, j = right - 1; i < j; i++, j--) {
        chars[i] = 'R';
        chars[j] = 'L';
      }
    }
    left = right;
  }
  return chars.slice(1, -1).join('');
}

module.exports = { pushDominoes };
