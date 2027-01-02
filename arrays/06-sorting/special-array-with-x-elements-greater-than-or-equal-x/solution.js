function specialArray(nums) {
  const s = [...nums].sort((a, b) => b - a);
  for (let x = 1; x <= s.length; x++) {
    if (s[x - 1] >= x && (x === s.length || s[x] < x)) return x;
  }
  return -1;
}

module.exports = { specialArray };
