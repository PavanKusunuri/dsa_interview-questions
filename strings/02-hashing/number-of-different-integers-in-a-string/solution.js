function numDifferentIntegers(word) {
  return new Set((word.match(/\d+/g) ?? []).map((x) => x.replace(/^0+/, ''))).size;
}

module.exports = { numDifferentIntegers };
