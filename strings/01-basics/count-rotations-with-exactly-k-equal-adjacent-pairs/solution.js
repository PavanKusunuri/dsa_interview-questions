function countRotations(s, k) {
  const n = s.length;
  const equal = Array.from({ length: n }, (_, i) => (s[i] === s[(i + n - 1) % n] ? 1 : 0));
  const circle = equal.reduce((a, b) => a + b, 0);
  return equal.filter((cut) => circle - cut === k).length;
}

module.exports = { countRotations };
