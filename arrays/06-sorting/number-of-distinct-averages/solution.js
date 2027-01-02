function distinctAverages(nums) {
  const s = [...nums].sort((a, b) => a - b);
  return new Set(s.slice(0, s.length / 2).map((x, i) => x + s[s.length - 1 - i])).size;
}

module.exports = { distinctAverages };
