function absDifference(nums, k) {
  const s = [...nums].sort((a, b) => a - b);
  const sum = (a) => a.reduce((x, y) => x + y, 0);
  return sum(s.slice(-k)) - sum(s.slice(0, k));
}

module.exports = { absDifference };
