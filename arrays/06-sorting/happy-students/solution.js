function countWays(nums) {
  const s = [...nums].sort((a, b) => a - b);
  let ways = 0;
  for (let size = 0; size <= s.length; size++) {
    if ((size === 0 || s[size - 1] < size) && (size === s.length || s[size] > size)) ways++;
  }
  return ways;
}

module.exports = { countWays };
