function numOfStrings(patterns, word) {
  return patterns.filter((p) => word.includes(p)).length;
}

module.exports = { numOfStrings };
