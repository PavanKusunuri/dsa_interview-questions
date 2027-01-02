function findSubsequences(nums) {
  const result = [];
  const path = [];
  const go = (start) => {
    if (path.length > 1) result.push([...path]);
    const used = new Set();
    for (let i = start; i < nums.length; i++) {
      if (used.has(nums[i]) || (path.length && nums[i] < path[path.length - 1])) continue;
      used.add(nums[i]);
      path.push(nums[i]);
      go(i + 1);
      path.pop();
    }
  };
  go(0);
  return result;
}

module.exports = { findSubsequences };
