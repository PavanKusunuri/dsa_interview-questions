function trimMean(arr) {
  const cut = arr.length / 20;
  const kept = [...arr].sort((a, b) => a - b).slice(cut, arr.length - cut);
  return kept.reduce((a, b) => a + b, 0) / kept.length;
}

module.exports = { trimMean };
