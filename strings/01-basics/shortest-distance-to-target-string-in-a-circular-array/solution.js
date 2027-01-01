function closestTarget(words, target, startIndex) {
  const n = words.length;
  let best = -1;
  words.forEach((w, i) => {
    if (w !== target) return;
    const d = Math.min(Math.abs(i - startIndex), n - Math.abs(i - startIndex));
    if (best < 0 || d < best) best = d;
  });
  return best;
}

module.exports = { closestTarget };
