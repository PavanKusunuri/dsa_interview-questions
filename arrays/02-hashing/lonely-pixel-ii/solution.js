function findBlackPixel(picture, target) {
  const patterns = new Map();
  for (const row of picture) {
    const key = row.join('');
    patterns.set(key, (patterns.get(key) ?? 0) + 1);
  }
  const columns = picture[0].map((_, c) => picture.filter((row) => row[c] === 'B').length);
  let total = 0;
  for (const [pattern, times] of patterns) {
    if (times !== target || [...pattern].filter((v) => v === 'B').length !== target) continue;
    [...pattern].forEach((v, c) => {
      if (v === 'B' && columns[c] === target) total += target;
    });
  }
  return total;
}

module.exports = { findBlackPixel };
