function minimumLevels(possible) {
  const total = possible.reduce((a, x) => a + (x ? 1 : -1), 0);
  let score = 0;
  for (let i = 0; i + 1 < possible.length; i++) {
    score += possible[i] ? 1 : -1;
    if (score > total - score) return i + 1;
  }
  return -1;
}

module.exports = { minimumLevels };
