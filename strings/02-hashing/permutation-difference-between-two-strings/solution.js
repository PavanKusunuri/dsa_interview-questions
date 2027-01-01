function findPermutationDifference(s, t) {
  return [...s].reduce((total, c, i) => total + Math.abs(i - t.indexOf(c)), 0);
}

module.exports = { findPermutationDifference };
