function countPairs(nums, target) {
  const s = [...nums].sort((a, b) => a - b);
  let i = 0;
  let j = s.length - 1;
  let total = 0;
  while (i < j) {
    if (s[i] + s[j] < target) total += j - i++;
    else j--;
  }
  return total;
}

module.exports = { countPairs };
