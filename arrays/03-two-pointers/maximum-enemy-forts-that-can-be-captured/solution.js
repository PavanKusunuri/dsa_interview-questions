function captureForts(forts) {
  let best = 0;
  let last = -1;
  forts.forEach((f, i) => {
    if (!f) return;
    if (last >= 0 && forts[last] === -f) best = Math.max(best, i - last - 1);
    last = i;
  });
  return best;
}

module.exports = { captureForts };
