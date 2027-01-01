function findLusLengthPair(a, b) {
  return a === b ? -1 : Math.max(a.length, b.length);
}

module.exports = { findLusLengthPair };
