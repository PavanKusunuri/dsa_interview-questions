function getStrongest(arr, k) {
  const s = [...arr].sort((a, b) => a - b);
  const centre = s[(s.length - 1) >> 1];
  return s.sort((a, b) => Math.abs(b - centre) - Math.abs(a - centre) || b - a).slice(0, k);
}

module.exports = { getStrongest };
