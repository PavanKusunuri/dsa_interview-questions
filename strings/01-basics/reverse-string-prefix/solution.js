function reversePrefix(s, k) {
  return [...s.slice(0, k)].reverse().join('') + s.slice(k);
}

module.exports = { reversePrefix };
