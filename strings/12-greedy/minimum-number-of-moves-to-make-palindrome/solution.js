function minMovesToMakePalindrome(s) {
  const chars = [...s];
  let moves = 0;
  while (chars.length) {
    const j = chars.lastIndexOf(chars[0]);
    if (j === 0) moves += chars.length >> 1;
    else {
      moves += chars.length - 1 - j;
      chars.splice(j, 1);
    }
    chars.shift();
  }
  return moves;
}

module.exports = { minMovesToMakePalindrome };
