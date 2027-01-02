function numSubarraysWithSum(nums, goal) {
  const seen = new Array(nums.length + 1).fill(0);
  seen[0] = 1;
  let total = 0;
  let count = 0;
  for (const x of nums) {
    total += x;
    if (total >= goal) count += seen[total - goal];
    seen[total]++;
  }
  return count;
}

module.exports = { numSubarraysWithSum };
