function arrayRankTransform(arr) {
  const values = [...new Set(arr)].sort((a, b) => a - b);
  const rank = new Map(values.map((v, i) => [v, i + 1]));
  return arr.map((v) => rank.get(v));
}

module.exports = { arrayRankTransform };
