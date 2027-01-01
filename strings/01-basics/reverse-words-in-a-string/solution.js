function reverseWords(s) {
  return s.split(' ').filter(Boolean).reverse().join(' ');
}

module.exports = { reverseWords };
