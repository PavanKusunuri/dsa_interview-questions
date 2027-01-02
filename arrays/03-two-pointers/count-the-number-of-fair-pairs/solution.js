function countFairPairs(nums, lower, upper) {
  const s = [...nums].sort((a, b) => a - b);
  const below = (limit) => {
    let i = 0;
    let j = s.length - 1;
    let total = 0;
    while (i < j) {
      if (s[i] + s[j] < limit) total += j - i++;
      else j--;
    }
    return total;
  };
  return below(upper + 1) - below(lower);
}

module.exports = { countFairPairs };
