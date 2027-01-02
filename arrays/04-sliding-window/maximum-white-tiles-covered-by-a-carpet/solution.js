function maximumWhiteTiles(tiles, carpetLen) {
  const s = [...tiles].sort((a, b) => a[0] - b[0]);
  let best = 0;
  let covered = 0;
  let right = 0;
  s.forEach(([start, end], left) => {
    const limit = start + carpetLen - 1;
    while (right < s.length && s[right][1] <= limit) {
      covered += s[right][1] - s[right][0] + 1;
      right++;
    }
    const partial = right < s.length ? Math.max(0, limit - s[right][0] + 1) : 0;
    best = Math.max(best, covered + partial);
    if (right > left) covered -= end - start + 1;
    else right = left + 1;
  });
  return best;
}

module.exports = { maximumWhiteTiles };
