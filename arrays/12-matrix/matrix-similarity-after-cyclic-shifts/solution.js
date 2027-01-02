function areSimilar(mat, k) {
  return mat.every((row) => row.every((x, i) => x === row[(i + k) % row.length]));
}

module.exports = { areSimilar };
