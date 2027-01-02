function combinationSum2(candidates, target) {
  const nums = [...candidates].sort((a, b) => a - b);
  const result = [];
  const path = [];
  const go = (start, rest) => {
    if (rest === 0) result.push([...path]);
    for (let i = start; i < nums.length && nums[i] <= rest; i++) {
      if (i > start && nums[i] === nums[i - 1]) continue;
      path.push(nums[i]);
      go(i + 1, rest - nums[i]);
      path.pop();
    }
  };
  go(0, target);
  return result;
}

module.exports = { combinationSum2 };
