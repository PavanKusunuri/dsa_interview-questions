function numberOfWeakCharacters(properties) {
  let best = 0;
  let weak = 0;
  for (const [, defense] of [...properties].sort((a, b) => b[0] - a[0] || a[1] - b[1])) {
    if (defense < best) weak++;
    best = Math.max(best, defense);
  }
  return weak;
}

module.exports = { numberOfWeakCharacters };
