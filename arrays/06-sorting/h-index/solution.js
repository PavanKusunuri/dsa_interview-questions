function hIndex(citations) {
  return [...citations].sort((a, b) => b - a).filter((c, i) => c > i).length;
}

module.exports = { hIndex };
