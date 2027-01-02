function canMakeArithmeticProgression(arr) {
  const s = [...arr].sort((a, b) => a - b);
  return s.every((x, i) => i < 2 || x - s[i - 1] === s[1] - s[0]);
}

module.exports = { canMakeArithmeticProgression };
