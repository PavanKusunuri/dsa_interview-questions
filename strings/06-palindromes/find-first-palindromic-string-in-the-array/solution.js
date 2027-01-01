function firstPalindrome(words) {
  return words.find((w) => w === [...w].reverse().join('')) ?? '';
}

module.exports = { firstPalindrome };
