function countQuadruplets(nums) {
  const n = nums.length;
  const differences = new Map();
  let total = 0;
  for (let b = n - 3; b > 0; b--) {
    const c = b + 1;
    for (let d = c + 1; d < n; d++) {
      const value = nums[d] - nums[c];
      differences.set(value, (differences.get(value) ?? 0) + 1);
    }
    for (let a = 0; a < b; a++) total += differences.get(nums[a] + nums[b]) ?? 0;
  }
  return total;
}

module.exports = { countQuadruplets };
