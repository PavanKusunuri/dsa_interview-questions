function findFinalValue(nums, original) {
  const seen = new Set(nums);
  while (seen.has(original)) original *= 2;
  return original;
}

module.exports = { findFinalValue };
