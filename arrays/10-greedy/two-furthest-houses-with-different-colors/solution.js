function maxDistance(colors) {
  const n = colors.length;
  let best = 0;
  colors.forEach((c, i) => {
    if (c !== colors[0]) best = Math.max(best, i);
    if (c !== colors[n - 1]) best = Math.max(best, n - 1 - i);
  });
  return best;
}

module.exports = { maxDistance };
