function minimumOperations(nums, target) {
  let total = 0;
  let previous = 0;
  for (let i = 0; i < nums.length; i++) {
    const d = target[i] - nums[i];
    if (d > 0) total += Math.max(0, d - Math.max(previous, 0));
    else total += Math.max(0, Math.min(previous, 0) - d);
    previous = d;
  }
  return total;
}

module.exports = { minimumOperations };
