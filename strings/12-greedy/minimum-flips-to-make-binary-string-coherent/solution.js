function minFlipsCoherent(s) {
  const ones = s.split('1').length - 1;
  let best = Math.min(Math.max(0, ones - 1), s.length - ones);
  if (s.length >= 2) {
    const inner = s.slice(1, -1).split('1').length - 1;
    best = Math.min(best, (s[0] !== '1' ? 1 : 0) + (s[s.length - 1] !== '1' ? 1 : 0) + inner);
  }
  return best;
}

module.exports = { minFlipsCoherent };
