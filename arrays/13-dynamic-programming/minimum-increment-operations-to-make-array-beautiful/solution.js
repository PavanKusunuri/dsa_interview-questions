function minIncrementOperations(nums, k) {
  let a = 0;
  let b = 0;
  let c = 0;
  for (const x of nums) [a, b, c] = [b, c, Math.max(0, k - x) + Math.min(a, b, c)];
  return Math.min(a, b, c);
}

module.exports = { minIncrementOperations };
