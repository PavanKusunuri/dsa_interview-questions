function combinationSum4(nums, target) {
  const ways = new Array(target + 1).fill(0);
  ways[0] = 1;
  for (let value = 1; value <= target; value++) {
    for (const x of nums) if (x <= value) ways[value] += ways[value - x];
  }
  return ways[target];
}

module.exports = { combinationSum4 };
