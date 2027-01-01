function isValidShuffle(first, second, result) {
  const sorted = (s) => [...s].sort().join('');
  return sorted(first + second) === sorted(result);
}

module.exports = { isValidShuffle };
